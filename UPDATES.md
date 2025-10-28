# Recent Updates - Domain Linter & Report Fixes

## 🔍 New Feature: Domain Structure Linter

### What It Does
Validates domain structure before expensive evaluation runs:
- ✅ Config has at least 2 LLMs
- ✅ All tasks have required fields
- ✅ MCP servers are properly configured
- ✅ `use_specified_server` consistency checks

### How to Use

```bash
# Lint your domain before pushing
uv run alignerr_mcp lint-domain --domain {your-domain}
```

### Validation Rules

#### Config.yaml
- Must define at least **2 LLMs** (for model comparison)
- Must define at least 1 agent
- Must define at least 1 benchmark

#### Task JSON Files
All tasks must have:
- `category` (string)
- `question` (string)  
- `use_specified_server` (boolean)
- `mcp_servers` (array)
- `output_format` (object)
- `evaluators` (non-empty array with `func` and `op` fields)

#### MCP Server Rules

**Rule 1**: If `use_specified_server: true`, task MUST have `mcp_servers` with at least one server
```json
{
  "use_specified_server": true,
  "mcp_servers": [{"name": "my-server"}]  // ✅ Required
}
```

**Rule 2**: If `use_specified_server: false`, agent MUST have servers in config.yaml
```yaml
kind: agent
spec:
  config:
    servers:
      - name: my-server  # ✅ Required
```

**Rule 3**: If task has `mcp_servers`, `use_specified_server` MUST be `true`
```json
{
  "use_specified_server": true,  // ✅ Must be true
  "mcp_servers": [{"name": "my-server"}]
}
```

---

## 🐛 Bug Fixes

### 1. HTML Report Generator
**Fixed**: Report parser crashed when `op_args` was `None`

Tasks without optional cosmetic fields (like `op_args.question`) now work correctly:
```json
{
  "evaluators": [{
    "func": "raw",
    "op": "=",
    "value": {"status": "completed"}
    // No op_args needed! ✅
  }]
}
```

### 2. GitHub Workflows
**Added**: Pre-validation linting in template CI

PRs now run domain linter **before** triggering expensive evaluations:
1. Fast feedback on structure issues
2. Prevents wasted evaluation runs
3. Clear error messages with fix suggestions

---

## 🔄 How to Update

### For Contributors

```bash
# Pull latest changes
git pull origin main

# Update CLI submodule (has new linter)
git submodule update --init --recursive

# Reinstall
uv sync

# Verify new command
uv run alignerr_mcp lint-domain --help
```

### If Submodule Issues

```bash
# Force update CLI submodule
cd lbx_mcp_universe_cli
git fetch origin
git checkout main  
git pull origin main
cd ..

# Reinstall
uv sync --reinstall
```

---

## 📋 Updated Workflow

### Old Workflow
1. Write domain
2. Push to PR
3. Wait for evaluation (expensive)
4. See errors in HTML report

### New Workflow ✅
1. Write domain
2. **Lint locally**: `uv run alignerr_mcp lint-domain --domain {domain}`
3. Fix structure issues
4. Push to PR
5. **Auto-lint in GitHub** (fast, catches issues early)
6. Evaluation runs (only if linting passes)
7. HTML report with individual task results

---

## 🎯 Benefits

1. **Faster Feedback**: Linting takes seconds vs minutes for evaluation
2. **Clearer Errors**: Specific messages about what's wrong and how to fix
3. **Cost Savings**: Don't waste evaluation runs on invalid domains
4. **Better DX**: Catch issues locally before pushing

---

## 📚 Examples

### ✅ Valid Healthcare Domain

```yaml
# config.yaml
kind: llm
spec:
  name: llm-1
  config:
    model_name: openai/gpt-4o
---
kind: llm
spec:
  name: llm-2
  config:
    model_name: anthropic/claude-sonnet-4-5  # 2 LLMs ✅
---
kind: agent
spec:
  name: ReAct-agent
  # No servers in config ✅ (tasks specify servers)
---
kind: benchmark
spec:
  agent: ReAct-agent
  tasks:
    - tasks/my_task.json
```

```json
// tasks/my_task.json
{
  "category": "operations",
  "question": "Do something",
  "use_specified_server": true,  // ✅
  "mcp_servers": [{"name": "healthcare_server"}],  // ✅
  "output_format": {"answer": "..."},
  "evaluators": [{"func": "raw", "op": "=", "value": {...}}]
}
```

### ❌ Common Errors

**Error: Only 1 LLM**
```yaml
kind: llm  # Only 1 LLM ❌
```
**Fix**: Add second LLM (different model for comparison)

**Error: use_specified_server mismatch**
```json
{
  "use_specified_server": false,  // ❌ But has mcp_servers
  "mcp_servers": [{"name": "my-server"}]
}
```
**Fix**: Set `use_specified_server: true`

**Error: No servers anywhere**
```json
// Task
{
  "use_specified_server": false,  // Will use agent servers
  "mcp_servers": []  // No task servers
}
```
```yaml
# Agent config - no servers either ❌
kind: agent
spec:
  config:
    llm: llm-1
    # No servers! Agent has no tools!
```
**Fix**: Either add servers to task OR agent config

