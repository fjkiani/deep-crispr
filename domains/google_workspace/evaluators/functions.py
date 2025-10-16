"""
Evaluation functions for Google Sheets tasks
"""
# pylint: disable=broad-exception-caught,unused-argument
import os
import json
from pathlib import Path
from typing import Any, Tuple
from google.oauth2 import service_account
from googleapiclient.discovery import build
from lbx_cli.mcpuniverse.evaluator.functions import compare_func

# Constants
SCOPES = [
  'https://www.googleapis.com/auth/spreadsheets.readonly',
  'https://www.googleapis.com/auth/documents.readonly',
  'https://www.googleapis.com/auth/presentations.readonly'
]

def _get_service_account_path():
    """Get the service account path, checking multiple locations."""
    # Check environment variable first
    env_path = os.environ.get('SERVICE_ACCOUNT_PATH') or os.environ.get('GOOGLE_SERVICE_ACCOUNT_PATH')
    if env_path and os.path.exists(env_path):
        return env_path

    # Check current directory
    if os.path.exists('google-service-account.json'):
        return 'google-service-account.json'

    # Check project root (go up from mcpuniverse/evaluator/google_sheets/)
    project_root = Path(__file__).parent.parent.parent.parent
    root_service_account = project_root / 'google-service-account.json'
    if root_service_account.exists():
        return str(root_service_account)

    return 'google-service-account.json'  # Default fallback

SERVICE_ACCOUNT_PATH = _get_service_account_path()


def get_sheets_service():
    """Get authenticated Google Sheets service."""
    if SERVICE_ACCOUNT_PATH and os.path.exists(SERVICE_ACCOUNT_PATH):
        creds = service_account.Credentials.from_service_account_file(
            SERVICE_ACCOUNT_PATH,
            scopes=SCOPES
        )
    else:
        raise ValueError(f"Service account file not found: {SERVICE_ACCOUNT_PATH}")

    return build('sheets', 'v4', credentials=creds)


def get_cell_value(spreadsheet_id: str, cell_range: str) -> Any:
    """
    Get value from a specific cell in a Google Spreadsheet.

    Args:
        spreadsheet_id: The ID of the spreadsheet
        cell_range: Cell range in A1 notation (e.g., 'Sheet1!B93')

    Returns:
        The cell value
    """
    try:
        service = get_sheets_service()
        result = service.spreadsheets().values().get(
            spreadsheetId=spreadsheet_id,
            range=cell_range
        ).execute()

        values = result.get('values', [])
        if values and len(values) > 0 and len(values[0]) > 0:
            return values[0][0]
        return None
    except Exception as e:
        print(f"Error getting cell value: {e}")
        return None


@compare_func(name="google_sheets.check_dcf_value")
async def check_dcf_value(x: dict, *args, **kwargs) -> Tuple[bool, str]:
    """
    Check if the DCF analysis spreadsheet has been properly filled out.

    This evaluator checks:
    1. The agent provides a spreadsheet ID
    2. The spreadsheet exists and is accessible
    3. Key DCF values are filled in (specifically cell B93 - PRESENT VALUE OF TERMINAL VALUE)
    4. The value is reasonable (non-zero, numeric)

    Args:
        x: The agent's output dictionary
        args: Contains (value, op_args) where op_args has:
            - expected_cell: Cell to check (default: 'Discounted Cash Flow - EX!B93')
            - min_value: Minimum expected value (default: 1000)
            - max_value: Maximum expected value (default: 100000)

    Returns:
        Tuple of (success: bool, error_message: str)
    """
    _, op_args = args
    user_output_dict = x

    # Extract configuration
    expected_cell = op_args.get('expected_cell', 'C77')  # Default to just cell reference
    min_value = op_args.get('min_value', 1000)
    max_value = op_args.get('max_value', 100000)

    # Check format - expect spreadsheet_id in output
    if 'spreadsheet_id' not in user_output_dict:
        return False, "Output format error: Missing key 'spreadsheet_id'. Agent should provide the ID of the filled spreadsheet."

    spreadsheet_id = user_output_dict['spreadsheet_id']

    # Validate spreadsheet_id format (should be a non-empty string)
    if not isinstance(spreadsheet_id, str) or not spreadsheet_id.strip():
        return False, f"Invalid spreadsheet_id: Expected non-empty string, got {spreadsheet_id}"

    # Check if sheet_name is provided in output
    if 'sheet_name' in user_output_dict:
        sheet_name = user_output_dict['sheet_name']
        # If expected_cell doesn't have sheet name, prepend it
        if '!' not in expected_cell:
            full_cell_ref = f"{sheet_name}!{expected_cell}"
        else:
            # Replace the sheet name in expected_cell with the actual sheet_name from output
            full_cell_ref = f"{sheet_name}!{expected_cell.split('!')[-1]}"
    else:
        # No sheet_name provided, use expected_cell as-is
        full_cell_ref = expected_cell

    # Try to get the cell value
    try:
        cell_value = get_cell_value(spreadsheet_id, full_cell_ref)

        if cell_value is None:
            return False, f"Cell {full_cell_ref} is empty or not found in spreadsheet {spreadsheet_id}"

        # Try to convert to float
        try:
            # Handle potential string formatting (commas, currency symbols, etc.)
            if isinstance(cell_value, str):
                # Remove common formatting characters
                cleaned_value = cell_value.replace(',', '').replace('$', '').replace('%', '').strip()

                # Check if this looks like a label/header rather than a value
                if any(keyword in cell_value.lower() for keyword in ['value', 'terminal', 'enterprise', 'present', 'wacc', 'beta', 'debt', 'equity']):
                    return False, f"Cell {full_cell_ref} contains a label/header '{cell_value}' instead of a numeric value. This might be the wrong cell - check if the value is in a different column or row."

                numeric_value = float(cleaned_value)
            else:
                numeric_value = float(cell_value)
        except (ValueError, TypeError) as e:
            return False, f"Cell {full_cell_ref} value '{cell_value}' is not numeric: {e}. Check if you're reading the correct cell."

        # Check if value is in reasonable range
        if numeric_value < min_value:
            return False, f"DCF value {numeric_value} is below minimum expected value {min_value}. The calculation may be incorrect."

        if numeric_value > max_value:
            return False, f"DCF value {numeric_value} exceeds maximum expected value {max_value}. The calculation may be incorrect."

        # Success!
        return True, f"DCF analysis complete. Present Value of Terminal Value: {numeric_value}"

    except Exception as e:
        return False, f"Error accessing spreadsheet {spreadsheet_id}: {str(e)}. Make sure the service account has access to this spreadsheet."


@compare_func(name="google_sheets.check_multiple_cells")
async def check_multiple_cells(x: dict, *args, **kwargs) -> Tuple[bool, str]:
    """
    Check multiple cells in a Google Spreadsheet to ensure they are filled.

    Args:
        x: The agent's output dictionary containing 'spreadsheet_id'
        args: Contains (value, op_args) where op_args has:
            - cells: List of cell ranges to check (e.g., ['Sheet1!B93', 'Sheet1!B77'])
            - require_numeric: Whether cells must be numeric (default: True)

    Returns:
        Tuple of (success: bool, error_message: str)
    """
    _, op_args = args
    user_output_dict = x

    # Extract configuration
    cells = op_args.get('cells', [])
    require_numeric = op_args.get('require_numeric', True)

    if not cells:
        return False, "Configuration error: 'cells' list is empty"

    # Check format
    if 'spreadsheet_id' not in user_output_dict:
        return False, "Output format error: Missing key 'spreadsheet_id'"

    spreadsheet_id = user_output_dict['spreadsheet_id']

    # Check each cell
    errors = []
    for cell_range in cells:
        try:
            cell_value = get_cell_value(spreadsheet_id, cell_range)

            if cell_value is None:
                errors.append(f"Cell {cell_range} is empty or not found")
                continue

            if require_numeric:
                try:
                    if isinstance(cell_value, str):
                        cleaned_value = cell_value.replace(',', '').replace('$', '').strip()
                        float(cleaned_value)
                    else:
                        float(cell_value)
                except (ValueError, TypeError):
                    errors.append(f"Cell {cell_range} value '{cell_value}' is not numeric")

        except Exception as e:
            errors.append(f"Error checking cell {cell_range}: {str(e)}")

    if errors:
        return False, "; ".join(errors)

    return True, f"All {len(cells)} cells are properly filled"


@compare_func(name="google_sheets.check_tickers_created")
async def check_tickers_created(x: dict, *args, **kwargs) -> Tuple[bool, str]:
    """
    Check if ticker symbols and stock prices have been properly created in the new sheet.

    This evaluator checks:
    1. The agent provides a spreadsheet ID and sheet name
    2. The spreadsheet exists and is accessible
    3. The specified sheet contains ticker symbols and stock prices
    4. The data is properly formatted with ticker symbols and numeric prices

    Args:
        x: The agent's output dictionary
        args: Contains (value, op_args) where op_args has:
            - expected_sheet: Sheet name to check (default: 'companies stocks')
            - min_tickers: Minimum number of tickers expected (default: 1)
            - require_prices: Whether stock prices are required (default: True)

    Returns:
        Tuple of (success: bool, error_message: str)
    """
    _, op_args = args
    user_output_dict = x

    # Extract configuration
    expected_sheet = op_args.get('expected_sheet', 'companies stocks')
    min_tickers = op_args.get('min_tickers', 1)
    require_prices = op_args.get('require_prices', True)

    # Check format - expect spreadsheet_id in output
    if 'spreadsheet_id' not in user_output_dict:
        return False, "Output format error: Missing key 'spreadsheet_id'. Agent should provide the ID of the spreadsheet."

    spreadsheet_id = user_output_dict['spreadsheet_id']

    # Validate spreadsheet_id format (should be a non-empty string)
    if not isinstance(spreadsheet_id, str) or not spreadsheet_id.strip():
        return False, f"Invalid spreadsheet_id: Expected non-empty string, got {spreadsheet_id}"

    # Check if sheet_name is provided in output
    if 'sheet_name' not in user_output_dict:
        return False, "Output format error: Missing key 'sheet_name'. Agent should provide the name of the created sheet."

    sheet_name = user_output_dict['sheet_name']

    # Try to get the sheet data
    try:
        service = get_sheets_service()

        # Get all data from the specified sheet
        result = service.spreadsheets().values().get(
            spreadsheetId=spreadsheet_id,
            range=sheet_name
        ).execute()

        values = result.get('values', [])

        if not values:
            return False, f"Sheet '{sheet_name}' is empty or not found in spreadsheet {spreadsheet_id}"

        # Check if we have at least the minimum number of tickers
        if len(values) < min_tickers + 1:  # +1 for header row
            return False, f"Sheet '{sheet_name}' has only {len(values)-1} rows, expected at least {min_tickers} tickers"

        # Check for ticker symbols and prices
        ticker_count = 0
        price_count = 0

        for i, row in enumerate(values):
            if i == 0:  # Skip header row
                continue

            if len(row) >= 1 and row[0].strip():  # Check for ticker symbol
                ticker_count += 1

            if len(row) >= 2 and row[1].strip():  # Check for price
                try:
                    # Try to convert to float to verify it's a valid price
                    price_str = row[1].replace(',', '').replace('$', '').strip()
                    float(price_str)
                    price_count += 1
                except (ValueError, IndexError):
                    pass

        # Check minimum ticker count
        if ticker_count < min_tickers:
            return False, f"Found only {ticker_count} ticker symbols, expected at least {min_tickers}"

        # Check if prices are required and present
        if require_prices and price_count < min_tickers:
            return False, f"Found only {price_count} valid stock prices, expected at least {min_tickers}"

        # Success!
        return True, f"Successfully created {ticker_count} tickers with {price_count} prices in sheet '{sheet_name}'"

    except Exception as e:
        return False, f"Error accessing spreadsheet {spreadsheet_id}: {str(e)}. Make sure the service account has access to this spreadsheet."





# --- google docs functions
def get_docs_service():
    """Get authenticated Google Docs service."""
    if SERVICE_ACCOUNT_PATH and os.path.exists(SERVICE_ACCOUNT_PATH):
        creds = service_account.Credentials.from_service_account_file(
            SERVICE_ACCOUNT_PATH,
            scopes=SCOPES
        )
    else:
        raise ValueError(f"Service account file not found: {SERVICE_ACCOUNT_PATH}")

    return build('docs', 'v1', credentials=creds)


def get_document_content(document_id: str) -> str:
    """
    Get the full text content of a Google Document.

    Args:
        document_id: The ID of the document

    Returns:
        The document content as a string
    """
    try:
        service = get_docs_service()
        document = service.documents().get(documentId=document_id).execute()

        # Extract content
        content = document.get('body', {}).get('content', [])

        # Process the content to extract text
        text_content = []
        for element in content:
            if 'paragraph' in element:
                paragraph = element['paragraph']
                paragraph_text = ""
                for text_run in paragraph.get('elements', []):
                    if 'textRun' in text_run:
                        paragraph_text += text_run['textRun'].get('content', '')
                if paragraph_text.strip():
                    text_content.append(paragraph_text.strip())

        return '\n'.join(text_content)
    except Exception as e:
        print(f"Error getting document content: {e}")
        return ""


def get_document_title(document_id: str) -> str:
    """
    Get the title of a Google Document.

    Args:
        document_id: The ID of the document

    Returns:
        The document title
    """
    try:
        service = get_docs_service()
        document = service.documents().get(documentId=document_id).execute()
        return document.get('title', '')
    except Exception as e:
        print(f"Error getting document title: {e}")
        return ""


@compare_func(name="google_docs.check_document_content")
async def check_document_content(x: dict, value: Any, op_args: dict, *args, **kwargs) -> Tuple[bool, str]:
    """
    Check if a Google Document contains expected content.

    This evaluator checks:
    1. The agent provides a document ID
    2. The document exists and is accessible
    3. The document contains expected text content

    Args:
        x: The agent's output dictionary
        value: The expected value (not used in this function)
        op_args: Dictionary containing:
            - expected_text: Text that should be present in the document
            - case_sensitive: Whether text matching should be case sensitive (default: False)
            - min_length: Minimum expected document length (default: 10)

    Returns:
        Tuple of (success: bool, error_message: str)
    """
    user_output_dict = x

    # Extract configuration
    expected_text = op_args.get('expected_text', '')
    case_sensitive = op_args.get('case_sensitive', False)
    min_length = op_args.get('min_length', 10)

    # Check format - expect document_id in output
    if 'document_id' not in user_output_dict:
        return False, "Output format error: Missing key 'document_id'. Agent should provide the ID of the created/modified document."

    document_id = user_output_dict['document_id']

    # Validate document_id format (should be a non-empty string)
    if not isinstance(document_id, str) or not document_id.strip():
        return False, f"Invalid document_id: Expected non-empty string, got {document_id}"

    # Try to get the document content
    try:
        content = get_document_content(document_id)

        if not content:
            return False, f"Document {document_id} is empty or not accessible"

        # Check minimum length
        if len(content) < min_length:
            return False, f"Document content is too short ({len(content)} chars). Expected at least {min_length} characters."

        # Check for expected text if provided
        if expected_text:
            if case_sensitive:
                text_found = expected_text in content
            else:
                text_found = expected_text.lower() in content.lower()

            if not text_found:
                return False, f"Expected text '{expected_text}' not found in document. Document content: {content[:200]}..."

        # Success!
        return True, f"Document content verified. Length: {len(content)} characters"

    except Exception as e:
        return False, f"Error accessing document {document_id}: {str(e)}. Make sure the service account has access to this document."


@compare_func(name="google_docs.check_document_title")
async def check_document_title(x: dict, value: Any, op_args: dict, *args, **kwargs) -> Tuple[bool, str]:
    """
    Check if a Google Document has the expected title.

    Args:
        x: The agent's output dictionary containing 'document_id'
        value: The expected value (not used in this function)
        op_args: Dictionary containing:
            - expected_title: The expected document title
            - case_sensitive: Whether title matching should be case sensitive (default: False)

    Returns:
        Tuple of (success: bool, error_message: str)
    """
    user_output_dict = x

    # Extract configuration
    expected_title = op_args.get('expected_title', '')
    case_sensitive = op_args.get('case_sensitive', False)

    if not expected_title:
        return False, "Configuration error: 'expected_title' is required"

    # Check format
    if 'document_id' not in user_output_dict:
        return False, "Output format error: Missing key 'document_id'"

    document_id = user_output_dict['document_id']

    # Try to get the document title
    try:
        actual_title = get_document_title(document_id)

        if not actual_title:
            return False, f"Could not retrieve title for document {document_id}"

        # Compare titles
        if case_sensitive:
            title_matches = expected_title == actual_title
        else:
            title_matches = expected_title.lower() == actual_title.lower()

        if not title_matches:
            return False, f"Title mismatch. Expected: '{expected_title}', Actual: '{actual_title}'"

        return True, f"Document title verified: '{actual_title}'"

    except Exception as e:
        return False, f"Error accessing document {document_id}: {str(e)}"


@compare_func(name="google_docs.check_document_creation")
async def check_document_creation(x: dict, value: Any, op_args: dict, *args, **kwargs) -> Tuple[bool, str]:
    """
    Check if a Google Document was successfully created.

    This evaluator checks:
    1. The agent provides a document ID
    2. The document exists and is accessible
    3. The document has a reasonable title
    4. The document has some content (if expected)

    Args:
        x: The agent's output dictionary
        value: The expected value (not used in this function)
        op_args: Dictionary containing:
            - expected_title_pattern: Pattern that should match the document title (optional)
            - require_content: Whether the document must have content (default: True)
            - min_content_length: Minimum content length if content is required (default: 5)

    Returns:
        Tuple of (success: bool, error_message: str)
    """
    user_output_dict = x

    # Extract configuration
    expected_title_pattern = op_args.get('expected_title_pattern', '')
    require_content = op_args.get('require_content', True)
    min_content_length = op_args.get('min_content_length', 5)

    # Check format
    if 'document_id' not in user_output_dict:
        return False, "Output format error: Missing key 'document_id'"

    document_id = user_output_dict['document_id']

    # Try to get the document info
    try:
        title = get_document_title(document_id)
        content = get_document_content(document_id)

        if not title:
            return False, f"Document {document_id} does not exist or is not accessible"

        # Check title pattern if provided
        if expected_title_pattern:
            if expected_title_pattern.lower() not in title.lower():
                return False, f"Document title '{title}' does not match expected pattern '{expected_title_pattern}'"

        # Check content if required
        if require_content:
            if not content or len(content.strip()) < min_content_length:
                return False, f"Document has insufficient content. Length: {len(content) if content else 0}, Required: {min_content_length}"

        # Success!
        return True, f"Document created successfully. Title: '{title}', Content length: {len(content)} characters"

    except Exception as e:
        return False, f"Error accessing document {document_id}: {str(e)}"


@compare_func(name="google_docs.check_text_replacement")
async def check_text_replacement(x: dict, value: Any, op_args: dict, *args, **kwargs) -> Tuple[bool, str]:
    """
    Check if text replacement was successful in a Google Document.

    Args:
        x: The agent's output dictionary containing 'document_id'
        value: The expected value (not used in this function)
        op_args: Dictionary containing:
            - old_text: The text that should have been replaced
            - new_text: The text that should now be present
            - case_sensitive: Whether text matching should be case sensitive (default: False)

    Returns:
        Tuple of (success: bool, error_message: str)
    """
    user_output_dict = x

    # Extract configuration
    old_text = op_args.get('old_text', '')
    new_text = op_args.get('new_text', '')
    case_sensitive = op_args.get('case_sensitive', False)

    if not old_text or not new_text:
        return False, "Configuration error: Both 'old_text' and 'new_text' are required"

    # Check format
    if 'document_id' not in user_output_dict:
        return False, "Output format error: Missing key 'document_id'"

    document_id = user_output_dict['document_id']

    # Try to get the document content
    try:
        content = get_document_content(document_id)

        if not content:
            return False, f"Document {document_id} is empty or not accessible"

        # Check if old text is still present
        if case_sensitive:
            old_text_present = old_text in content
            new_text_present = new_text in content
        else:
            old_text_present = old_text.lower() in content.lower()
            new_text_present = new_text.lower() in content.lower()

        if old_text_present:
            return False, f"Old text '{old_text}' is still present in the document"

        if not new_text_present:
            return False, f"New text '{new_text}' not found in the document"

        return True, f"Text replacement successful. Old text removed, new text present"

    except Exception as e:
        return False, f"Error accessing document {document_id}: {str(e)}"


@compare_func(name="google_docs.check_document_list")
async def check_document_list(x: dict, value: Any, op_args: dict, *args, **kwargs) -> Tuple[bool, str]:
    """
    Check if the agent successfully listed Google Documents.

    Args:
        x: The agent's output dictionary
        value: The expected value (not used in this function)
        op_args: Dictionary containing:
            - min_documents: Minimum number of documents expected (default: 1)
            - expected_titles: List of document titles that should be present (optional)

    Returns:
        Tuple of (success: bool, error_message: str)
    """
    user_output_dict = x

    # Extract configuration
    min_documents = op_args.get('min_documents', 1)
    expected_titles = op_args.get('expected_titles', [])

    # Check if the output contains document information
    # The agent might return the raw JSON or parse it into a more readable format
    if 'documents' in user_output_dict:
        documents = user_output_dict['documents']
    elif 'document_list' in user_output_dict:
        documents = user_output_dict['document_list']
    else:
        return False, "Output format error: Missing document list. Expected 'documents' or 'document_list' key."

    if not isinstance(documents, list):
        return False, f"Document list should be an array, got {type(documents)}"

    # Check minimum number of documents
    if len(documents) < min_documents:
        return False, f"Expected at least {min_documents} documents, found {len(documents)}"

    # Check for expected titles if provided
    if expected_titles:
        found_titles = []
        for doc in documents:
            if isinstance(doc, dict) and 'title' in doc:
                found_titles.append(doc['title'])
            elif isinstance(doc, str):
                found_titles.append(doc)

        missing_titles = []
        for expected_title in expected_titles:
            if not any(expected_title.lower() in found_title.lower() for found_title in found_titles):
                missing_titles.append(expected_title)

        if missing_titles:
            return False, f"Expected document titles not found: {missing_titles}. Found titles: {found_titles}"

    return True, f"Document list verified. Found {len(documents)} documents"


# -- Google Slides evaluators --
def get_slides_service():
    """Get authenticated Google Slides service."""
    if SERVICE_ACCOUNT_PATH and os.path.exists(SERVICE_ACCOUNT_PATH):
        creds = service_account.Credentials.from_service_account_file(
            SERVICE_ACCOUNT_PATH,
            scopes=SCOPES
        )
    else:
        raise ValueError(f"Service account file not found: {SERVICE_ACCOUNT_PATH}")

    return build('slides', 'v1', credentials=creds)


def get_presentation_content(presentation_id: str) -> str:
    """
    Get the content of a Google Slides presentation.

    Args:
        presentation_id: The ID of the presentation

    Returns:
        JSON string containing the presentation content
    """
    try:
        service = get_slides_service()
        presentation = service.presentations().get(presentationId=presentation_id).execute()

        # Extract slides content
        slides_content = []
        for slide in presentation.get('slides', []):
            slide_data = {
                'slide_id': slide.get('objectId', ''),
                'page_elements': []
            }

            # Process page elements (text boxes, shapes, etc.)
            for element in slide.get('pageElements', []):
                element_data = {
                    'element_id': element.get('objectId', ''),
                    'element_type': None,
                    'content': '',
                    'position': element.get('transform', {})
                }

                # Handle text elements
                if 'shape' in element:
                    shape = element['shape']
                    if 'text' in shape and 'textElements' in shape['text']:
                        text_content = ""
                        for text_element in shape['text']['textElements']:
                            if 'textRun' in text_element:
                                text_content += text_element['textRun'].get('content', '')
                        element_data['element_type'] = 'text'
                        element_data['content'] = text_content.strip()

                # Handle images
                elif 'image' in element:
                    element_data['element_type'] = 'image'
                    element_data['content'] = element['image'].get('sourceUrl', '')

                # Handle tables
                elif 'table' in element:
                    element_data['element_type'] = 'table'
                    table_data = []
                    for row in element['table'].get('tableRows', []):
                        row_data = []
                        for cell in row.get('tableCells', []):
                            cell_text = ""
                            for text_element in cell.get('text', {}).get('textElements', []):
                                if 'textRun' in text_element:
                                    cell_text += text_element['textRun'].get('content', '')
                            row_data.append(cell_text.strip())
                        table_data.append(row_data)
                    element_data['content'] = table_data

                slide_data['page_elements'].append(element_data)

            slides_content.append(slide_data)

        return json.dumps({
            "presentation_id": presentation_id,
            "title": presentation.get('title', ''),
            "slides": slides_content,
            "slide_count": len(slides_content)
        })
    except Exception as e:
        print(f"Error getting presentation content: {e}")
        return ""


def get_presentation_title(presentation_id: str) -> str:
    """
    Get the title of a Google Slides presentation.

    Args:
        presentation_id: The ID of the presentation

    Returns:
        The presentation title
    """
    try:
        service = get_slides_service()
        presentation = service.presentations().get(presentationId=presentation_id).execute()
        return presentation.get('title', '')
    except Exception as e:
        print(f"Error getting presentation title: {e}")
        return ""


@compare_func(name="google_slides.check_presentation_creation")
async def check_presentation_creation(x: dict, *args, **kwargs) -> Tuple[bool, str]:
    """
    Check if a Google Slides presentation was successfully created.

    This evaluator checks:
    1. The agent provides a presentation ID
    2. The presentation exists and is accessible
    3. The presentation has a reasonable title
    4. The presentation has some content (if expected)

    Args:
        x: The agent's output dictionary
        args: Contains (value, op_args) where op_args has:
            - expected_title_pattern: Pattern that should match the presentation title (optional)
            - require_content: Whether the presentation must have content (default: True)
            - min_slides: Minimum number of slides if content is required (default: 1)

    Returns:
        Tuple of (success: bool, error_message: str)
    """
    _, op_args = args
    user_output_dict = x

    # Extract configuration
    expected_title_pattern = op_args.get('expected_title_pattern', '')
    require_content = op_args.get('require_content', True)
    min_slides = op_args.get('min_slides', 1)

    # Check format - expect presentation_id in output
    if 'presentation_id' not in user_output_dict:
        return False, "Output format error: Missing key 'presentation_id'. Agent should provide the ID of the created presentation."

    presentation_id = user_output_dict['presentation_id']

    # Validate presentation_id format (should be a non-empty string)
    if not isinstance(presentation_id, str) or not presentation_id.strip():
        return False, f"Invalid presentation_id: Expected non-empty string, got {presentation_id}"

    # Try to get the presentation info
    try:
        title = get_presentation_title(presentation_id)
        content = get_presentation_content(presentation_id)

        if not title:
            return False, f"Presentation {presentation_id} does not exist or is not accessible"

        # Check title pattern if provided
        if expected_title_pattern:
            if expected_title_pattern.lower() not in title.lower():
                return False, f"Presentation title '{title}' does not match expected pattern '{expected_title_pattern}'"

        # Check content if required
        if require_content:
            if not content:
                return False, f"Presentation has no content or is not accessible"

            # Parse content to check slide count
            try:
                content_data = json.loads(content)
                slide_count = content_data.get('slide_count', 0)
                if slide_count < min_slides:
                    return False, f"Presentation has only {slide_count} slides, expected at least {min_slides}"
            except json.JSONDecodeError:
                return False, f"Could not parse presentation content"

        # Success!
        return True, f"Presentation created successfully. Title: '{title}', Content accessible"

    except Exception as e:
        return False, f"Error accessing presentation {presentation_id}: {str(e)}. Make sure the service account has access to this presentation."


@compare_func(name="google_slides.check_presentation_content")
async def check_presentation_content(x: dict, *args, **kwargs) -> Tuple[bool, str]:
    """
    Check if a Google Slides presentation contains expected content.

    This evaluator checks:
    1. The agent provides a presentation ID
    2. The presentation exists and is accessible
    3. The presentation contains expected text content
    4. The presentation has the expected number of slides

    Args:
        x: The agent's output dictionary
        args: Contains (value, op_args) where op_args has:
            - expected_text: Text that should be present in the presentation
            - case_sensitive: Whether text matching should be case sensitive (default: False)
            - min_slides: Minimum expected number of slides (default: 1)
            - expected_slides: Exact number of slides expected (optional)

    Returns:
        Tuple of (success: bool, error_message: str)
    """
    _, op_args = args
    user_output_dict = x

    # Extract configuration
    expected_text = op_args.get('expected_text', '')
    case_sensitive = op_args.get('case_sensitive', False)
    min_slides = op_args.get('min_slides', 1)
    expected_slides = op_args.get('expected_slides', None)

    # Check format - expect presentation_id in output
    if 'presentation_id' not in user_output_dict:
        return False, "Output format error: Missing key 'presentation_id'. Agent should provide the ID of the presentation."

    presentation_id = user_output_dict['presentation_id']

    # Validate presentation_id format (should be a non-empty string)
    if not isinstance(presentation_id, str) or not presentation_id.strip():
        return False, f"Invalid presentation_id: Expected non-empty string, got {presentation_id}"

    # Try to get the presentation content
    try:
        content = get_presentation_content(presentation_id)

        if not content:
            return False, f"Presentation {presentation_id} is empty or not accessible"

        # Parse the content
        try:
            content_data = json.loads(content)
        except json.JSONDecodeError:
            return False, f"Could not parse presentation content for {presentation_id}"

        # Check slide count
        slide_count = content_data.get('slide_count', 0)
        if slide_count < min_slides:
            return False, f"Presentation has only {slide_count} slides, expected at least {min_slides}"

        if expected_slides is not None and slide_count != expected_slides:
            return False, f"Presentation has {slide_count} slides, expected exactly {expected_slides}"

        # Check for expected text if provided
        if expected_text:
            # Combine title and all slide content for text search
            full_text = content_data.get('title', '') + ' ' + str(content_data.get('slides', []))

            if case_sensitive:
                text_found = expected_text in full_text
            else:
                text_found = expected_text.lower() in full_text.lower()

            if not text_found:
                return False, f"Expected text '{expected_text}' not found in presentation. Content preview: {full_text[:200]}..."

        # Success!
        return True, f"Presentation content verified. Slides: {slide_count}, Content accessible"

    except Exception as e:
        return False, f"Error accessing presentation {presentation_id}: {str(e)}. Make sure the service account has access to this presentation."


@compare_func(name="google_slides.evaluate_faang_presentation")
async def evaluate_faang_presentation(x: dict, *args, **kwargs) -> Tuple[bool, str]:
    """
    Evaluate a FAANG companies presentation for completeness.

    This evaluator checks:
    1. The agent provides a presentation ID
    2. The presentation exists and is accessible
    3. FAANG-related content is present
    4. Financial data is included
    5. The presentation has sufficient slides

    Args:
        x: The agent's output dictionary
        args: Contains (value, op_args) where op_args has:
            - min_slides: Minimum number of slides expected (default: 5)
            - require_financial_data: Whether financial data is required (default: True)

    Returns:
        Tuple of (success: bool, error_message: str)
    """
    _, op_args = args
    user_output_dict = x

    # Extract configuration
    min_slides = op_args.get('min_slides', 5)
    require_financial_data = op_args.get('require_financial_data', True)

    # Check format - expect presentation_id in output
    if 'presentation_id' not in user_output_dict:
        return False, "Output format error: Missing key 'presentation_id'. Agent should provide the ID of the FAANG presentation."

    presentation_id = user_output_dict['presentation_id']

    # Validate presentation_id format (should be a non-empty string)
    if not isinstance(presentation_id, str) or not presentation_id.strip():
        return False, f"Invalid presentation_id: Expected non-empty string, got {presentation_id}"

    # Try to get the presentation content
    try:
        content = get_presentation_content(presentation_id)

        if not content:
            return False, f"Presentation {presentation_id} is empty or not accessible"

        # Parse the content
        try:
            content_data = json.loads(content)
        except json.JSONDecodeError:
            return False, f"Could not parse presentation content for {presentation_id}"

        # Check slide count
        slide_count = content_data.get('slide_count', 0)
        if slide_count < min_slides:
            return False, f"FAANG presentation has only {slide_count} slides, expected at least {min_slides}"

        # Check for FAANG companies (basic check without specific list)
        full_text = content_data.get('title', '') + ' ' + str(content_data.get('slides', []))
        faang_keywords = ['meta', 'facebook', 'apple', 'amazon', 'netflix', 'google', 'alphabet', 'faang']
        found_keywords = []
        for keyword in faang_keywords:
            if keyword.lower() in full_text.lower():
                found_keywords.append(keyword)

        if not found_keywords:
            return False, f"No FAANG-related content found in presentation. Expected keywords like: {faang_keywords}"

        # Check for financial terms if required
        if require_financial_data:
            financial_terms = ['revenue', 'profit', 'earnings', 'market cap', 'stock', 'financial', 'quarterly', 'annual', 'billion', 'million']
            found_financial_terms = []
            for term in financial_terms:
                if term.lower() in full_text.lower():
                    found_financial_terms.append(term)

            if not found_financial_terms:
                return False, f"No financial data found in presentation. Expected terms like: {financial_terms}"

        # Check for structured content (slides should have elements)
        slides = content_data.get('slides', [])
        slides_with_content = 0
        for slide in slides:
            if slide.get('page_elements') and len(slide['page_elements']) > 0:
                slides_with_content += 1

        if slides_with_content < min_slides:
            return False, f"Only {slides_with_content} slides have content, expected at least {min_slides}"

        # Success!
        return True, f"FAANG presentation verified. Keywords found: {found_keywords}, Slides: {slide_count}, Content slides: {slides_with_content}"

    except Exception as e:
        return False, f"Error accessing presentation {presentation_id}: {str(e)}. Make sure the service account has access to this presentation."


@compare_func(name="google_slides.check_presentation_list")
async def check_presentation_list(x: dict, *args, **kwargs) -> Tuple[bool, str]:
    """
    Check if the agent successfully listed Google Slides presentations.

    Args:
        x: The agent's output dictionary
        args: Contains (value, op_args) where op_args has:
            - min_presentations: Minimum number of presentations expected (default: 1)
            - expected_titles: List of presentation titles that should be present (optional)

    Returns:
        Tuple of (success: bool, error_message: str)
    """
    _, op_args = args
    user_output_dict = x

    # Extract configuration
    min_presentations = op_args.get('min_presentations', 1)
    expected_titles = op_args.get('expected_titles', [])

    # Check if the output contains presentation information
    # The agent might return the raw JSON or parse it into a more readable format
    if 'presentations' in user_output_dict:
        presentations = user_output_dict['presentations']
    elif 'presentation_list' in user_output_dict:
        presentations = user_output_dict['presentation_list']
    else:
        return False, "Output format error: Missing presentation list. Expected 'presentations' or 'presentation_list' key."

    if not isinstance(presentations, list):
        return False, f"Presentation list should be an array, got {type(presentations)}"

    # Check minimum number of presentations
    if len(presentations) < min_presentations:
        return False, f"Expected at least {min_presentations} presentations, found {len(presentations)}"

    # Check for expected titles if provided
    if expected_titles:
        found_titles = []
        for pres in presentations:
            if isinstance(pres, dict) and 'title' in pres:
                found_titles.append(pres['title'])
            elif isinstance(pres, str):
                found_titles.append(pres)

        missing_titles = []
        for expected_title in expected_titles:
            if not any(expected_title.lower() in found_title.lower() for found_title in found_titles):
                missing_titles.append(expected_title)

        if missing_titles:
            return False, f"Expected presentation titles not found: {missing_titles}. Found titles: {found_titles}"

    return True, f"Presentation list verified. Found {len(presentations)} presentations"
