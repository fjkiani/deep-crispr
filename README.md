# LBX MCP Universe Template

**Welcome, First-Time Contributor!** 🎉

This template repository is your starting point for contributing new benchmark domains to the LBX MCP Universe. This guide will walk you through everything you need to know, from setup to submitting your first Pull Request.

## 🚀 Quick Links

- **📚 All Documentation** → [Documentation Index](DOCUMENTATION_INDEX.md) - Complete guide map
- **Not sure where to start?** → [Getting Started Guide](GETTING_STARTED.md) - Choose your learning path
- **Experienced developer?** → [QUICKSTART Guide](QUICKSTART.md) - 5-minute fast track
- **Need to understand structure?** → [Structure Guide](STRUCTURE_GUIDE.md) - Repository layout explained
- **🔌 MCP Servers Guide** → [MCP Servers Guide](MCP_SERVERS_GUIDE.md) - List servers, capabilities, and API setup
- **Want to contribute?** → [Contributing Guidelines](CONTRIBUTING.md) - Community guidelines
- **Visual workflow guide?** → [Workflow Diagram](WORKFLOW.md) - Process flowcharts
- **Deep dive into reference?** → [Reference Example](REFERENCE_EXAMPLE.md) - Study the example

## 📚 Table of Contents

- [What is This Template For?](#what-is-this-template-for)
- [Prerequisites](#prerequisites)
- [Step-by-Step Tutorial](#step-by-step-tutorial)
  - [1. Fork and Clone the Repository](#1-fork-and-clone-the-repository)
  - [2. Install Dependencies](#2-install-dependencies)
  - [3. Explore the Reference Example](#3-explore-the-reference-example)
  - [4. Create Your Own Domain](#4-create-your-own-domain)
  - [5. Implement Your Domain](#5-implement-your-domain)
  - [6. Validate Locally](#6-validate-locally)
  - [7. Submit a Pull Request](#7-submit-a-pull-request)
  - [8. Review CI Results](#8-review-ci-results)
- [Understanding the Structure](#understanding-the-structure)
- [Troubleshooting](#troubleshooting)
- [Support](#support)

---

## What is This Template For?

This template helps you create and submit **new benchmark domains** for testing AI agents that use MCP (Model Context Protocol) servers. A domain is a collection of tasks that test specific capabilities, like web search, data processing, or API interactions.

### What You'll Create

- **Domain:** A specific capability area (e.g., `web_search`, `pdf_generation`, `email_automation`)
- **Tasks:** 50+ JSON files defining test cases with questions and expected answers
- **Evaluators:** Python functions that check if agent responses are correct
- **Configuration:** YAML file that ties everything together

### Reference Example Included

This template includes a **complete `web_search` domain** with 55 tasks as your reference. Use it as a guide!

---

## Prerequisites

Before starting, ensure you have:

### Required Tools

1. **Git** (version 2.13+)
   ```bash
   git --version
   ```

2. **UV** (Python package manager) - [Install UV](https://github.com/astral-sh/uv)
   ```bash
   # On macOS/Linux
   curl -LsSf https://astral.sh/uv/install.sh | sh
   
   # On Windows (PowerShell)
   powershell -c "irm https://astral.sh/uv/install.ps1 | iex"
   
   # Verify installation
   uv --version
   ```

3. **Python** (3.10+) - UV will manage this for you
   ```bash
   python --version
   ```

### Recommended Tools

- **GitHub CLI** (`gh`) - Makes PR creation easier
```bash
  # Install gh
  brew install gh  # macOS
  # or download from https://cli.github.com/
  
  # Authenticate
  gh auth login
  ```

### Optional: API Keys

If your domain requires external services (like Google Search):
- Store them in environment variables
- Never commit them to git
- Add them as GitHub Secrets for CI (we'll cover this later)

---

## Step-by-Step Tutorial

### 1. Fork and Clone the Repository

#### Fork the Repository (via GitHub UI)

1. Go to the template repository on GitHub
2. Click the **"Fork"** button (top right)
3. Select your account/organization

#### Clone with Submodules

```bash
# Clone YOUR fork with submodules
git clone --recurse-submodules git@github.com:YOUR_USERNAME/lbx_mcp_universe_template.git

# Navigate into the directory
cd lbx_mcp_universe_template

# Verify submodules are initialized
git submodule status
```

**Expected output:**
```
 abc1234... lbx_mcp_universe_cli (heads/main)
 def5678... lbx_mcp_universe_mcp_servers_mothership (heads/main)
```

#### Troubleshooting: Submodules Not Initialized

If you forgot `--recurse-submodules` during clone:

```bash
# Initialize submodules manually
git submodule update --init --recursive

# Verify again
git submodule status
```

---

### 2. Install Dependencies

#### One-Command Setup

```bash
# UV automatically:
# - Creates a virtual environment (.venv/)
# - Installs the CLI from submodule
# - Installs all dependencies
uv sync
```

This takes 1-2 minutes. ☕

#### Verify Installation

```bash
# Test the CLI (use 'uv run' prefix - no activation needed!)
uv run alignerr_mcp --version

# List available commands
uv run alignerr_mcp --help

# List available domains
uv run alignerr_mcp list
```

**Expected output:**
```
Available domains:
  - web_search (55 tasks)
```

#### Alternative: Activate Virtual Environment

If you prefer not to use `uv run` every time:

```bash
# Activate the virtual environment
source .venv/bin/activate  # macOS/Linux
# or
.venv\Scripts\activate     # Windows

# Now commands work directly
alignerr_mcp --help
alignerr_mcp list

# Deactivate when done
deactivate
```

---

### 3. Explore the Reference Example

The `web_search` domain is your blueprint. Let's explore it!

#### View Domain Information

```bash
# Get domain details
uv run alignerr_mcp info --domain web_search
```

**You'll see:**
- Domain description
- Number of tasks (55)
- Required MCP servers (google-search, fetch)
- Configuration details

#### Examine the Structure

```bash
# Look at the domain structure
tree domains/web_search/

# Or use ls
ls -la domains/web_search/
```

**Key files:**
```
domains/web_search/
├── config.yaml              # Benchmark configuration
├── tasks/                   # Task definitions
│   ├── info_search_task_0001.json
│   ├── info_search_task_0002.json
│   └── ... (53 more files)
├── evaluators/              # Evaluation logic
│   ├── __init__.py
│   └── functions.py
├── README.md                # Documentation
└── TASK_BREAKDOWN.md        # Task categories
```

#### Read a Sample Task

```bash
# View a task file
cat domains/web_search/tasks/info_search_task_0001.json
```

**You'll see:**
```json
{
    "category": "general",
    "question": "I'm looking for someone based on the clues...",
    "output_format": {
        "answer": "[Your answer]"
    },
    "use_specified_server": true,
    "mcp_servers": [
        {"name": "google-search"},
        {"name": "fetch"}
    ],
    "evaluators": [
        {
            "func": "raw",
            "op": "google_search.llm_as_a_judge",
            "op_args": {
                "question": "...",
                "correct_answer": "Ollie Watkins"
            }
        }
    ]
}
```

#### Read the Documentation

```bash
# Read the reference implementation guide
cat REFERENCE_EXAMPLE.md

# Read the web_search domain README
cat domains/web_search/README.md
```

**Pro Tip:** Study these files carefully - they're your best guide!

---

### 4. Create Your Own Domain

Now let's create your domain! We'll use `email_automation` as an example.

#### Step 4.1: Create Domain Structure

```bash
# Create a new domain
uv run alignerr_mcp create-domain --name email_automation
```

**This creates:**
```
domains/email_automation/
├── config.yaml              # Template configuration
├── tasks/                   # Empty tasks folder
├── evaluators/              # Template evaluators
│   ├── __init__.py
│   └── functions.py
└── README.md                # Template README
```

#### Step 4.2: Create Tasks Directory

```bash
# Create tasks directory if not created
mkdir -p domains/email_automation/tasks
```

#### Step 4.3: Define Your Domain Scope

Before creating tasks, define what your domain tests:

**Example: Email Automation Domain**
- **Capability:** Testing email operations via MCP servers
- **MCP Servers:** `email`, `google-sheets` (for contact management)
- **Task Categories:**
  - Sending emails
  - Reading inbox
  - Filtering messages
  - Managing contacts
  - Email templates

Write this in `domains/email_automation/README.md`:

```bash
# Edit the README
vim domains/email_automation/README.md
# or use your preferred editor
```

---

### 5. Implement Your Domain

#### Step 5.1: Create Task Files

Create task JSON files in `domains/email_automation/tasks/`.

**Task Naming Convention:**
```
{category}_task_{number}.json

Examples:
- email_send_task_0001.json
- email_read_task_0001.json
- contact_mgmt_task_0001.json
```

**Task Template:**
```json
{
    "category": "email_send",
    "question": "Send an email to john@example.com with subject 'Meeting Reminder' and body 'Don't forget our meeting tomorrow at 2 PM.'",
    "output_format": {
        "status": "[success/failure]",
        "message_id": "[email ID]"
    },
    "use_specified_server": true,
    "mcp_servers": [
        {
            "name": "email"
        }
    ],
    "evaluators": [
        {
            "func": "raw",
            "op": "email_automation.check_email_sent",
            "op_args": {
                "recipient": "john@example.com",
                "subject": "Meeting Reminder"
            }
        }
    ]
}
```

**Create at least 50 tasks** for a comprehensive benchmark!

#### Step 5.2: Update Configuration

Edit `domains/email_automation/config.yaml`:

```yaml
kind: llm
spec:
  name: llm-1
  type: litellm
  config:
    model_name: openai/gpt-4o

---
kind: agent
spec:
  name: ReAct-agent
  type: react
  config:
    llm: llm-1
    instruction: |
      You are an AI agent specialized in email automation.
      Your task is to help users manage their email communications effectively.
      Use the available MCP servers to complete email-related tasks.
    max_iterations: 20
    summarize_tool_response: false

---
kind: benchmark
spec:
  description: Email Automation Benchmark - Tests email operations and management
  agent: ReAct-agent
  tasks:
    - tasks/email_send_task_0001.json
    - tasks/email_send_task_0002.json
    # ... add all your tasks
    - tasks/email_send_task_0050.json
```

#### Step 5.3: Implement Evaluators

Edit `domains/email_automation/evaluators/functions.py`:

```python
from mcpuniverse.evaluation.decorators import compare_func
from typing import Tuple

@compare_func(name="email_automation.check_email_sent")
async def check_email_sent(llm_response, *args, **kwargs) -> Tuple[bool, str]:
    """
    Evaluate if the email was sent successfully.
    
    Args:
        llm_response: The agent's response
        args: Evaluation arguments
        kwargs: Additional keyword arguments
    
    Returns:
        Tuple of (passed: bool, reason: str)
    """
    _, values = args
    recipient = values.get('recipient')
    subject = values.get('subject')
    
    # Extract status from response
    response_text = str(llm_response).lower()
    
    # Check if email was sent
    if 'success' in response_text or 'sent' in response_text:
        # Additional validation can be added here
        return True, f"Email successfully sent to {recipient}"
    else:
        return False, f"Failed to send email to {recipient}"

@compare_func(name="email_automation.llm_as_a_judge")
async def llm_as_a_judge(llm_response, *args, **kwargs) -> Tuple[bool, str]:
    """
    Use LLM to judge if the response is correct.
    More flexible for open-ended questions.
    """
    # Implementation similar to web_search example
    pass
```

#### Step 5.4: Complete Documentation

Update `domains/email_automation/README.md` with:
- Overview and purpose
- Required MCP servers
- API keys needed
- Task categories
- Usage examples
- Expected results

**Use `domains/web_search/README.md` as a template!**

---

### 6. Validate Locally

Before submitting a PR, test your domain locally.

#### Step 6.1: Setup Environment and API Keys

```bash
# Interactive setup for all API keys (LLMs + MCP servers)
uv run alignerr_mcp env setup

# Or setup specific category
uv run alignerr_mcp env setup --category llm

# Check configuration status
uv run alignerr_mcp env status

# View required environment variables
uv run alignerr_mcp env show
```

This configures API keys for:
- LLM providers (OpenAI, Anthropic, etc.)
- MCP servers (SerpAPI, API Football, etc.)
- Other services your domain requires

**📖 Complete guide:** [MCP Servers Guide - Configuring API Keys](MCP_SERVERS_GUIDE.md#configuring-api-keys)

#### Step 6.2: Discover and Install Required MCP Servers

```bash
# List all available MCP servers
uv run alignerr_mcp servers list

# View all server capabilities and required API keys
uv run alignerr_mcp servers capabilities

# Get detailed info about a specific server
uv run alignerr_mcp servers info email --capabilities

# Install servers your domain needs
uv run alignerr_mcp servers install email

# Verify installation
uv run alignerr_mcp servers list --installed
```

**🔌 See the [MCP Servers Guide](MCP_SERVERS_GUIDE.md) for complete information on:**
- All available servers and their capabilities
- How to configure API keys
- Server-specific setup instructions

#### Step 6.3: Basic Validation

```bash
# Validate domain structure and configuration
uv run alignerr_mcp validate --domain email_automation
```

**What this checks:**
- ✅ Directory structure is correct
- ✅ `config.yaml` is valid
- ✅ All task files exist and are valid JSON
- ✅ Evaluators are importable
- ✅ MCP servers are available

**Expected output (if successful):**
```
✅ Domain structure: PASS
✅ Configuration: PASS
✅ Task files: PASS (50/50)
✅ Evaluators: PASS
✅ MCP servers: PASS

Domain validation: ✅ PASSED
```

#### Step 6.4: Dry Run Evaluation (Optional)

If you want to test actual task execution:

```bash
# Run a single task
uv run alignerr_mcp validate --domain email_automation \
  --task email_send_task_0001 \
  --dry-run

# Run all tasks (this may take a while!)
uv run alignerr_mcp validate --domain email_automation \
  --dry-run
```

**Note:** This will actually execute tasks and may incur API costs.

#### Step 6.5: Pass@k Validation (Quality Check)

Test reliability across multiple runs:

```bash
# Run each task 3 times to check consistency
uv run alignerr_mcp validate --domain email_automation \
  --runs 3
```

**Good benchmarks have:**
- Pass@1: 30-70% (not too easy, not too hard)
- Pass@3: 50-85% (achievable with retries)
- Zero score rate: <5% (tasks are solvable)

---

### 7. Submit a Pull Request

Once your domain passes local validation, submit it for review!

#### Step 7.1: Create a Feature Branch

```bash
# Create a branch following the naming convention
git checkout -b domains/email_automation/v1
```

**Branch naming:** `domains/{domain-name}/v{version}`

#### Step 7.2: Add Your Domain

```bash
# Stage your domain files
git add domains/email_automation/

# Check what will be committed
git status
```

**Verify:**
- ✅ Only domain files are staged
- ❌ No `.env` files
- ❌ No API keys
- ❌ No `.venv/` or other build artifacts

#### Step 7.3: Commit Your Changes

```bash
# Commit with a clear message
git commit -m "feat: Add email_automation domain with 50 tasks

- Implements email sending, reading, and contact management tasks
- Uses email and google-sheets MCP servers
- Includes custom evaluators for email operations
- Complete documentation and task breakdown"
```

**Use conventional commits:**
- `feat:` for new domains
- `fix:` for corrections
- `docs:` for documentation updates

#### Step 7.4: Push to Your Fork

```bash
# Push your branch
git push origin domains/email_automation/v1
```

#### Step 7.5: Create Pull Request

**Option A: Using GitHub CLI (Recommended)**

```bash
# Create PR with gh CLI
gh pr create \
  --title "Add email_automation domain" \
  --body "This PR adds a new email_automation domain with 50 tasks testing email operations and management.

## Summary
- **Domain:** email_automation
- **Tasks:** 50 (email sending, reading, contacts)
- **MCP Servers:** email, google-sheets
- **Validation:** ✅ Passed locally

## Task Breakdown
- Email sending: 20 tasks
- Email reading: 15 tasks
- Contact management: 15 tasks

## Testing
- All tasks validated locally
- Pass@1 rate: 45%
- Pass@3 rate: 68%

## Checklist
- [x] 50+ tasks created
- [x] All tasks follow naming convention
- [x] Config file is valid
- [x] Evaluators implemented and tested
- [x] Documentation complete
- [x] Local validation passed
- [x] No secrets committed"
```

**Option B: Using GitHub Web UI**

1. Go to your fork on GitHub
2. Click **"Compare & pull request"** button
3. Fill in the PR template (similar to above)
4. Click **"Create pull request"**

---

### 8. Review CI Results

Once you submit your PR, automated CI workflows will run. Here's what to expect:

#### What the CI Does

The CI workflow (`ci.yml`) automatically:

1. **Validates Domain Structure**
   - Checks directory structure
   - Validates `config.yaml` syntax
   - Verifies task file formats
   - Ensures evaluators are importable

2. **Runs Full Evaluation** (if validation passes)
   - Executes all tasks
   - Measures Pass@k rates
   - Generates performance metrics
   - Creates detailed HTML reports

3. **Posts Results to PR**
   - Updates PR with validation status
   - Links to detailed reports
   - Shows performance metrics

#### Timeline

- **Structure validation:** 2-5 minutes
- **Full evaluation:** 30-60 minutes (depending on task count)

#### How to View CI Status

**In Your PR:**

1. **Check Status Badges**
   - Look for green ✅ or red ❌ next to "Domain Validation and Evaluation"

2. **Click "Details" Link**
   - Opens GitHub Actions page
   - Shows real-time logs

3. **Wait for Bot Comment**
   - A bot will post validation results
   - Includes links to detailed reports

**Example Bot Comment:**
```markdown
## 📊 Validation Results

| Check | Status |
|-------|--------|
| Structure Validation | ✅ PASS |
| Task Validation | ✅ PASS (50/50) |
| Evaluator Check | ✅ PASS |
| Full Evaluation | ✅ PASS |

**Domain:** `email_automation`

### Performance Metrics
- **Total Tasks:** 50
- **Pass@1:** 45%
- **Pass@3:** 68%
- **Average Score:** 58%

### Detailed Reports
📊 [View HTML Report](https://storage.googleapis.com/.../report.html)
📈 [View Metrics](https://storage.googleapis.com/.../metrics.json)

---
<sub>Automated validation from lbx-mcp-universe</sub>
```

#### Understanding the HTML Report

The CI generates a comprehensive HTML report with detailed analytics. Here's your guide to interpreting it:

##### Report Sections

**1. Executive Summary** 📊
Located at the top of the report:
- **Overall Pass Rate:** What % of tasks passed
- **Total Tasks:** Count of tasks executed
- **Average Score:** Mean score across all tasks (0-100)
- **Execution Time:** Total and average time per task
- **Model Used:** Which LLM model was tested
- **Date/Time:** When the evaluation ran

**2. Performance Dashboard** 📈
Visual metrics and charts:
- **Pass@k Curve:** Graph showing Pass@1, Pass@2, Pass@3... rates
  - *Pass@1:* Success rate on first attempt
  - *Pass@3:* Success rate within 3 attempts
  - **Target:** Pass@1 30-70%, Pass@3 50-85%
  
- **Score Distribution:** Histogram of task scores
  - *Look for:* Bell curve centered around 50-60%
  - *Warning:* Too many 0% or 100% scores
  
- **Category Breakdown:** Performance by task category
  - *Shows:* Which categories are harder/easier
  - *Use for:* Identifying areas to improve

**3. Task-by-Task Results** ✅❌
Detailed results for each task:

```
Task: email_send_task_0001
Status: ✅ PASS (Score: 85%)
Execution Time: 12.3s

Agent Response:
"I have successfully sent an email to john@example.com..."

Expected Answer:
"Email sent successfully to john@example.com with subject 'Meeting Reminder'"

Evaluation:
✅ PASSED: Email sent to correct recipient with proper subject line

Evaluator Used: email_automation.check_email_sent
```

**What to check:**
- ✅ Green tasks: Working correctly
- ❌ Red tasks: Need investigation
- Evaluation reasoning: Why it passed/failed

**4. Failure Analysis** 🔍
Critical section for debugging:

- **Zero Score Tasks:** Tasks that never pass
  ```
  Tasks with 0% pass rate (URGENT):
  - email_send_task_0023: Missing recipient validation
  - email_read_task_0007: Evaluator error
  ```
  *Action:* Fix these tasks first!

- **Low Score Tasks:** Consistently failing
  ```
  Tasks with <30% pass rate (NEEDS ATTENTION):
  - email_send_task_0015: Pass@1: 25%
  - contact_mgmt_task_0003: Pass@1: 20%
  ```
  *Action:* May be too difficult or have wrong ground truth

- **Common Failure Patterns:**
  ```
  Pattern 1: "Timeout exceeded" (8 tasks)
  → Tasks may require more iterations
  
  Pattern 2: "MCP server error" (3 tasks)
  → Check server configuration
  
  Pattern 3: "Wrong recipient" (5 tasks)
  → Evaluator needs improvement
  ```

**5. MCP Server Usage** 🔧
Shows which servers were called:
- **Server:** email, google-search, fetch
- **Call Count:** How many times each was used
- **Success Rate:** % of successful calls
- **Average Latency:** Response time

**6. Validation Log** 📝
Detailed execution log:
- Server initialization
- Task execution sequence
- Error messages
- Warnings

##### How to Access the Report

**Step 1: Find the Link**
After CI completes, a bot posts a comment on your PR:

```markdown
## 📊 Validation Results

...

### Detailed Reports
📊 [View HTML Report](https://storage.googleapis.com/.../report.html)
📥 [Download Results](https://storage.googleapis.com/.../results.zip)
```

**Step 2: Open the Report**
- **Option A:** Click the link to view in browser (if public)
- **Option B:** Download the report file
  ```bash
  # Download via curl (replace URL)
  curl -o report.html "https://storage.googleapis.com/..."
  
  # Open in browser
  open report.html  # macOS
  # or
  start report.html  # Windows
  ```

**Step 3: Navigate the Report**
- Use the **Table of Contents** at the top
- Click section links to jump directly
- Use browser search (Cmd+F / Ctrl+F) to find specific tasks

##### What to Look For

**✅ Good Signs (Approve & Merge Ready):**
```
✅ Overall Pass@1: 45% (target: 30-70%)
✅ Overall Pass@3: 68% (target: 50-85%)
✅ Zero score tasks: 0 (target: <5%)
✅ Score distribution: Normal curve
✅ No evaluation errors
✅ Average execution time: 25s (reasonable)
```

**⚠️ Warning Signs (Needs Tweaking):**
```
⚠️ Pass@1: 78% (too easy - consider harder tasks)
⚠️ Pass@1: 22% (too hard - simplify or fix ground truth)
⚠️ Zero score tasks: 3 (8%) - needs fixing
⚠️ 15 tasks with evaluation errors
⚠️ Category "advanced" has 10% pass rate (unbalanced)
```

**❌ Critical Issues (Must Fix):**
```
❌ Pass@1: 95% (tasks are trivial)
❌ Pass@1: 8% (tasks are nearly impossible)
❌ 20+ tasks with 0% pass rate
❌ Evaluation errors in 40% of tasks
❌ Missing MCP servers
❌ Validation failures
```

##### Example: Reading a Failing Task

**In the HTML report:**
```html
Task ID: email_send_task_0015
Status: ❌ FAIL (0/3 attempts)
Score: 0%

Agent Response (Attempt 1):
"Error: Could not connect to email server"

Agent Response (Attempt 2):
"Error: Could not connect to email server"

Agent Response (Attempt 3):
"Error: Could not connect to email server"

Expected:
Email sent to recipient@example.com

Evaluation:
❌ FAILED: No email was sent. MCP server returned error.

Error Details:
MCP server 'email' not configured correctly.
Missing environment variable: EMAIL_SMTP_SERVER
```

**How to fix:**
1. Issue identified: Missing env var
2. Action: Add EMAIL_SMTP_SERVER to CI secrets
3. Or: Update task to not require SMTP config
4. Or: Mock the email server for testing

##### Report Navigation Tips

1. **Start with Executive Summary**
   - Get overall picture
   - Identify if major issues exist

2. **Check Failure Analysis**
   - Find zero-score tasks
   - Look for patterns
   - Prioritize fixes

3. **Review Task-by-Task for Failed Tasks**
   - Understand why each failed
   - Check if it's task or evaluator issue

4. **Verify Performance Metrics**
   - Ensure pass rates in target ranges
   - Check score distribution

5. **Read Validation Log if Needed**
   - For unexplained errors
   - Server configuration issues

##### Downloading Results Data

The bot also provides downloadable data files:

**results-summary.json:**
```json
{
  "domain": "email_automation",
  "total_tasks": 50,
  "pass_at_1": 0.45,
  "pass_at_3": 0.68,
  "average_score": 58.3,
  "zero_score_count": 0,
  "execution_time_avg": 24.7
}
```

**task-results.json:**
Array of individual task results for programmatic analysis.

**validation.log:**
Full text log of the validation run.

##### Pro Tips for Report Review

1. **Compare Across Runs**
   - Save reports from each CI run
   - Track improvements over iterations
   - Ensure changes have positive impact

2. **Focus on Patterns, Not Individual Failures**
   - 1-2 failing tasks: Probably edge cases
   - 10+ failing tasks: Systematic issue

3. **Check Evaluation Reasoning**
   - Ensure evaluators are fair
   - Verify they check the right things
   - Look for inconsistencies

4. **Use Category Breakdown**
   - Identify weak task categories
   - Balance difficulty across categories

5. **Share Report with Reviewers**
   - Link to specific sections in PR comments
   - Explain your interpretation
   - Ask for feedback on metrics

#### What to Look For

**✅ Good Signs:**
- All validation checks pass
- Pass@1 between 30-70%
- Pass@3 between 50-85%
- No tasks with 0% pass rate
- Clear evaluation reasons

**⚠️ Warning Signs:**
- Pass@1 > 80% (tasks too easy)
- Pass@1 < 20% (tasks too hard)
- Many tasks with 0% pass rate (unsolvable)
- Evaluation errors
- Missing MCP servers

**❌ Must Fix:**
- Structure validation fails
- Config errors
- Invalid task JSON
- Missing evaluators
- Secrets committed

#### Responding to CI Failures

If CI fails, don't panic! Here's what to do:

**1. Check the Error Message**
```bash
# View CI logs on GitHub Actions page
# Look for the first error
```

**2. Fix Locally**
```bash
# Make corrections
# Re-run validation
uv run alignerr_mcp validate --domain email_automation

# Commit fix
git add domains/email_automation/
git commit -m "fix: Correct task file format in email_send_task_0003"
git push
```

**3. CI Re-runs Automatically**
- CI triggers on every push
- No need to close/reopen PR

**Common Fixes:**
- **JSON syntax errors:** Use a JSON validator
- **Missing evaluator:** Check function name matches task's `op` field
- **Config errors:** Validate YAML syntax
- **Import errors:** Ensure evaluators/__init__.py imports functions

---

## Understanding the Structure

### Architecture Overview

```
LBX MCP Universe Template
├── domains/                          # Your domains go here
│   ├── web_search/                   # Reference example
│   └── your_domain/                  # Your contribution
│
├── lbx_mcp_universe_cli/             # Git submodule - CLI tools
│   └── (Shared CLI for all repos)
│
├── lbx_mcp_universe_mcp_servers_mothership/  # Git submodule - MCP servers
│   └── servers/
│       ├── email/
│       ├── google_search/
│       └── ... (25+ servers)
│
├── .github/workflows/                # CI/CD automation
│   ├── ci.yml                        # Validates and evaluates PRs
│   ├── sync-to-mother.yml            # Syncs to mothership on merge
│   └── secret-scan.yml               # Prevents secret commits
│
├── pyproject.toml                    # Python project config
├── uv.lock                           # Dependency lock file
├── README.md                         # This file
└── REFERENCE_EXAMPLE.md              # Reference guide
```

### Domain Structure (Detailed)

```
domains/your_domain/
├── config.yaml                       # Required: Benchmark configuration
│   ├── LLM specification
│   ├── Agent configuration
│   └── Task references
│
├── tasks/                            # Required: Task definitions
│   ├── category1_task_0001.json
│   ├── category1_task_0002.json
│   └── ... (50+ files)
│
├── evaluators/                       # Required: Evaluation functions
│   ├── __init__.py
│   └── functions.py
│
├── README.md                         # Required: Documentation
│   ├── Domain overview
│   ├── Task breakdown
│   ├── Usage examples
│   └── Expected results
│
└── TASK_BREAKDOWN.md                 # Optional: Detailed task categories
```

### Git Submodules Explained

This template uses **git submodules** to share common code:

**What are submodules?**
- Separate git repositories embedded in your repository
- Allow sharing code across multiple repos
- Stay in sync with upstream changes

**Why use them here?**
- **CLI tools** are shared across all domain repos
- **MCP servers** are centrally managed
- Updates propagate to all repos

**Working with submodules:**

```bash
# Clone with submodules (initial)
git clone --recurse-submodules <repo-url>

# Update submodules to latest (periodic)
git submodule update --remote --merge

# Check submodule status
git submodule status

# If submodules are missing
git submodule update --init --recursive
```

**Important:** Don't edit submodule files directly! They're managed in separate repositories.

---

## Troubleshooting

### Issue: CLI Commands Not Found

**Symptoms:**
```bash
$ alignerr_mcp --help
command not found: alignerr_mcp
```

**Solutions:**

1. **Use `uv run` prefix (easiest):**
   ```bash
   uv run alignerr_mcp --help
   ```

2. **Activate virtual environment:**
   ```bash
   source .venv/bin/activate
   alignerr_mcp --help
   ```

3. **Reinstall dependencies:**
   ```bash
   uv sync --reinstall
   ```

4. **Check Python environment:**
   ```bash
   which python  # Should be .venv/bin/python
   uv pip list | grep alignerr
   ```

---

### Issue: Submodules Are Empty

**Symptoms:**
- `lbx_mcp_universe_cli/` directory is empty
- CLI commands fail with import errors

**Solutions:**

```bash
# Initialize submodules
git submodule update --init --recursive

# Then reinstall
uv sync

# Verify
ls -la lbx_mcp_universe_cli/
```

---

### Issue: Validation Fails with Import Errors

**Symptoms:**
```
ImportError: cannot import name 'your_function' from 'evaluators.functions'
```

**Solutions:**

1. **Check function name matches:**
   ```python
   # In evaluators/functions.py
   @compare_func(name="domain_name.function_name")  # Name must match
   async def function_name(...):
       pass
   ```

2. **Ensure function is imported in `__init__.py`:**
   ```python
   # In evaluators/__init__.py
   from .functions import *  # Or specific imports
   ```

3. **Verify task references correct function:**
   ```json
   {
     "evaluators": [{
       "op": "domain_name.function_name"  // Must match @compare_func name
     }]
   }
   ```

---

### Issue: JSON Syntax Errors in Tasks

**Symptoms:**
```
JSONDecodeError: Expecting ',' delimiter: line 10 column 5
```

**Solutions:**

1. **Validate JSON:**
```bash
   # Use jq to check syntax
   jq . domains/your_domain/tasks/task_0001.json
   ```

2. **Common issues:**
   - Missing commas between fields
   - Trailing commas (not allowed in JSON)
   - Unescaped quotes in strings
   - Missing closing brackets

3. **Use a JSON validator:**
   - [JSONLint](https://jsonlint.com/)
   - VS Code with JSON extension
   - Python's json.tool:
```bash
     python -m json.tool task_0001.json
     ```

---

### Issue: CI Fails with "Secrets Detected"

**Symptoms:**
```
Secret scanning: ❌ FAILED
API key detected in commit
```

**Solutions:**

1. **Remove secret from files:**
```bash
   # Edit file to remove secret
   vim domains/your_domain/config.yaml
   
   # Use environment variable instead
   # Before: api_key: sk-abc123...
   # After:  api_key: ${ANTHROPIC_API_KEY}
   ```

2. **Remove from git history (if already committed):**
   ```bash
   # Remove from git history
   git filter-branch --force --index-filter \
     "git rm --cached --ignore-unmatch domains/your_domain/config.yaml" \
     --prune-empty --tag-name-filter cat -- --all
   
   # Force push (⚠️ use with caution)
   git push origin --force --all
   ```

3. **Prevent future leaks:**
   - Use `.env` files (git-ignored by default)
   - Use environment variables
   - Never hardcode secrets
   - Review commits before pushing

---

### Issue: Pass@1 Rate is Too High/Low

**Symptoms:**
- Pass@1 > 80% (tasks too easy)
- Pass@1 < 20% (tasks too hard)

**Solutions:**

**If too easy:**
- Add more complex tasks
- Require multi-step reasoning
- Increase task ambiguity
- Test edge cases

**If too hard:**
- Simplify task instructions
- Provide clearer questions
- Check if MCP servers work correctly
- Verify ground truth answers are achievable

**Target ranges:**
- Pass@1: 30-70%
- Pass@3: 50-85%

---

### Issue: MCP Server Not Available

**Symptoms:**
```
Error: MCP server 'your_server' not found
```

**Solutions:**

1. **Check server name:**
   ```bash
   # List available servers
   uv run alignerr_mcp servers list
   ```

2. **Install the server:**
   ```bash
   # Install from mcp_servers_mothership submodule
   uv run alignerr_mcp servers install your_server
   ```

3. **Check server is in submodule:**
   ```bash
   ls lbx_mcp_universe_mcp_servers_mothership/servers/
   ```

4. **If server doesn't exist, you may need to create it first**
   - MCP server creation is a separate process
   - Coordinate with maintainers

---

### Issue: Virtual Environment Conflicts

**Symptoms:**
- Using Anaconda or system Python causes conflicts
- Wrong Python version

**Solutions:**

1. **Always use `uv run`:**
   ```bash
   uv run alignerr_mcp validate --domain your_domain
   ```

2. **Or explicitly activate project venv:**
   ```bash
   source .venv/bin/activate
   ```

3. **Deactivate other environments:**
   ```bash
   # If using Anaconda
   conda deactivate
   
   # Then activate project venv
   source .venv/bin/activate
   ```

---

### Issue: Long CI Runtime

**Symptoms:**
- CI takes > 1 hour to complete
- Timeout errors

**Solutions:**

1. **Reduce number of tasks (temporarily):**
   - Start with 10-20 tasks for initial testing
   - Add more after PR is approved

2. **Optimize task complexity:**
   - Simplify initial tasks
   - Reduce max_iterations in config

3. **Use parallel execution (if available):**
   - Check with maintainers about parallel CI options

---

## Support

### Documentation Resources

- **REFERENCE_EXAMPLE.md:** Deep dive into the web_search reference domain
- **UV_SETUP.md:** Detailed UV and dependency management guide
- **README_UV_SYNC.md:** Understanding UV sync process

### Getting Help

1. **Ask in Discord:**
   - 💬 Join the project-specific Discord channel
   - Get real-time help from maintainers and community
   - Share your progress and questions

2. **Check existing issues:**
   - [Template Issues](https://github.com/Alignerr-Code-Labeling/lbx_mcp_universe_template/issues)
   - [CLI Issues](https://github.com/Alignerr-Code-Labeling/lbx_mcp_universe_cli/issues)

3. **Report bugs:**
   - Create an issue with detailed description
   - Include error messages and steps to reproduce

### Before Asking for Help

Please include:
- ✅ Your operating system and version
- ✅ Python version (`python --version`)
- ✅ UV version (`uv --version`)
- ✅ Full error message (use code blocks)
- ✅ Steps to reproduce
- ✅ What you've tried already

**Good issue example:**
```markdown
## Issue: Validation fails with import error

**Environment:**
- OS: macOS 13.0
- Python: 3.11.5
- UV: 0.1.0

**Error:**
[paste full error message]

**Steps to reproduce:**
1. Created domain `email_automation`
2. Ran `uv run alignerr_mcp validate --domain email_automation`
3. Got import error

**What I tried:**
- Checked function name matches
- Verified __init__.py imports
- Ran uv sync --reinstall

**Files:**
[attach relevant files or code snippets]
```

---

## Best Practices

### Task Design

1. **Clear questions:** Make requirements unambiguous
2. **Verifiable answers:** Ground truth should be objective
3. **Appropriate difficulty:** Target 40-60% pass rate
4. **Diverse topics:** Cover different aspects of capability
5. **Proper evaluation:** Use flexible evaluation (LLM-as-a-judge when needed)

### Code Quality

1. **Follow conventions:** Use existing patterns (web_search example)
2. **Document thoroughly:** Clear README and comments
3. **Test locally first:** Don't rely on CI for testing
4. **Keep commits clean:** One logical change per commit
5. **No secrets:** Never commit API keys or credentials

### Collaboration

1. **Communicate early:** Discuss your domain idea before building
2. **Respond to reviews:** Address feedback promptly
3. **Update documentation:** Keep README current
4. **Help others:** Answer questions, review PRs

---

## Next Steps

Now that you've read this guide:

1. ✅ **Fork and clone** the template repository
2. ✅ **Install dependencies** with `uv sync`
3. ✅ **Explore** the web_search reference domain
4. ✅ **Create** your own domain
5. ✅ **Validate** locally before submitting
6. ✅ **Submit** a PR and celebrate! 🎉

---

## License

[Your License Here]

---

## Contributors

Thank you to all contributors! 🙏

[List of contributors]

---

**Questions?** Create an issue or join our community discussions!

**Ready to contribute?** Follow the tutorial above and submit your first PR!

**Need inspiration?** Check out the `web_search` domain - it's production-grade! 🏆
