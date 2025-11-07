"""Evaluator functions for GitLab MLOps domain"""
from lbx_cli.mcpuniverse.evaluator.functions import compare_func
from typing import Tuple, Any
import json
from .error_types import ErrorType

def unwrap_pydantic_and_parse_json(agent_response: Any) -> Tuple[bool, Any, str]:
    """
    Unwrap Pydantic objects and parse JSON from agent response.
    
    This handles the common case where responses come wrapped in Pydantic
    FunctionResult objects with nested content structures.
    
    Returns:
        (success: bool, data: dict, error: str)
        - If success: (True, parsed_data, "")
        - If failure: (False, None, "[parse_error] error message")
    """
    try:
        # Handle Pydantic FunctionResult objects
        if hasattr(agent_response, 'content'):
            content = agent_response.content
            if isinstance(content, list) and len(content) > 0:
                first_item = content[0]
                if hasattr(first_item, 'text'):
                    text = first_item.text
                else:
                    text = str(first_item)
            else:
                text = str(content)
        else:
            text = str(agent_response)
        
        # Clean markdown code blocks
        text = text.strip()
        if text.startswith('```json'):
            text = text[7:]
        elif text.startswith('```'):
            text = text[3:]
        if text.endswith('```'):
            text = text[:-3]
        text = text.strip()
        
        # Parse JSON
        data = json.loads(text)
        return True, data, ""
    
    except json.JSONDecodeError as e:
        error_msg = f"[{ErrorType.PARSE_ERROR.value}] JSON parsing failed: {str(e)}"
        return False, None, error_msg
    except Exception as e:
        error_msg = f"[{ErrorType.PARSE_ERROR.value}] Failed to extract response: {str(e)}"
        return False, None, error_msg


# ============================================
# EVALUATOR FUNCTIONS
# ============================================
# Individual evaluators will be added by TASK_014
# This file provides the infrastructure and helper functions

