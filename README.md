# LBX MCP Universe Template

This is the template repository for creating new domain-specific benchmarks in the LBX MCP Universe framework.

## 🚀 Quick Start

```bash
# Clone with submodules
git clone --recurse-submodules <repo-url>
cd lbx_mcp_universe_template

# Install dependencies
uv sync

# Run CLI commands (no activation needed!)
uv run alignerr_mcp list
uv run alignerr_mcp info --domain web_search
uv run alignerr_mcp validate --domain web_search
```

## 🏆 Reference Implementation Included

This template includes a **complete, production-ready example domain**: **`web_search`**

✅ **5-6 high-quality tasks**  
✅ **LLM-as-a-judge evaluation**  
✅ **Complete documentation**  
✅ **Best practices demonstrated**  

Use this as your guide when creating new domains!

## Architecture

The LBX MCP Universe uses a hub-and-spoke architecture:

```
lbx_mcp_universe_cli (shared CLI tools)
└── Submodule in all repos
    └── Contains domain management CLI
    └── Validation and evaluation tools

lbx_mcp_universe_template (blueprint)
└── Starting point for new domain repos
    └── Contains .github/workflows/
    └── Contains base domain classes
    └── Includes CLI as submodule

domain-specific-repos (per domain)
├── lbx-mcp-domain-{your-domain}
    ├── domains/{your-domain}/          # Your domain implementation
    ├── lbx_mcp_universe_cli/           # Git submodule
    └── .github/workflows/
        ├── ci.yml                       # Validation & evaluation
        ├── sync-to-mother.yml           # Auto-sync to mothership
        └── secret-scan.yml              # Secret scanning

lbx_mcp_universe_mothership (aggregator)
└── Central repository
    └── domains/
        ├── domain1/    # Synced from domain repos
        ├── domain2/
        └── ...
```

## Getting Started

### 1. Clone this template with submodules

```bash
git clone --recurse-submodules git@github.com:Alignerr-Code-Labeling/lbx_mcp_universe_template.git
cd lbx_mcp_universe_template
```

### 2. Install everything with one command

```bash
# UV automatically installs CLI from submodule + all dependencies
uv sync
```

This single command:
- ✅ Creates virtual environment (`.venv/`)
- ✅ Installs Alignerr CLI from submodule (editable mode)
- ✅ Installs all CLI dependencies (embedded mcpuniverse, LLM providers, etc.)
- ✅ Installs template dependencies
- ✅ Makes `alignerr_mcp` and `alignerr` commands available

### 3. Use the CLI

You have **three options** to run CLI commands:

#### Option A: Use `uv run` (Recommended - No Activation Needed)

```bash
# UV automatically uses the correct environment
uv run alignerr_mcp --help
uv run alignerr_mcp list
uv run alignerr_mcp env status
```

#### Option B: Activate Virtual Environment

```bash
# Activate the environment
source .venv/bin/activate

# Now commands work directly
alignerr_mcp --help
alignerr_mcp list
alignerr_mcp env status

# Deactivate when done
deactivate
```

#### Option C: Use Helper Script

```bash
# Use the convenience script
./run_cli.sh --help
./run_cli.sh list
./run_cli.sh env status
```

> **Note**: If `alignerr_mcp` or `alignerr` commands aren't found, ensure you're either:
> - Using `uv run` prefix, OR
> - Have activated the `.venv` virtual environment, OR
> - Are using the `./run_cli.sh` helper script

### 4. Explore the reference example

```bash
# Check the web_search reference domain
uv run alignerr_mcp info --domain web_search
uv run alignerr_mcp validate --domain web_search

# Or with activated environment:
# source .venv/bin/activate
# alignerr_mcp info --domain web_search
```

### 5. Create your own domain

```bash
# Create domain structure
uv run alignerr_mcp create-domain --name {your-domain}

# This creates:
# domains/{your-domain}/
# ├── service.py
# ├── data/
# │   └── sample_data.json
# └── variations/
#     └── variation_1/
#         ├── rules.py
#         ├── tasks.py
#         └── tools.py
```

### 6. Implement your domain

Edit the generated files to implement your domain logic.

### 7. Test locally

```bash
# Setup environment
uv run alignerr_mcp env setup --category llm

# Install required servers
uv run alignerr_mcp servers install google_search

# Validate domain
uv run alignerr_mcp validate --domain {your-domain}

# Pass@k validation
uv run alignerr_mcp validate --domain {your-domain} --runs 3

# Parallel execution with specific model
uv run alignerr_mcp validate --domain {your-domain} --model claude-3-5-sonnet-20241022 --parallel 8
```

### 8. Create a Pull Request

```bash
# Create feature branch
git checkout -b domains/{your-domain}/v1

# Commit your domain
git add domains/{your-domain}/
git commit -m "Add {your-domain} domain with variation_1"

# Push and create PR
git push origin domains/{your-domain}/v1
gh pr create --title "Add {your-domain} domain"
```

## Workflows

### CI Workflow (`.github/workflows/ci.yml`)

Automatically runs on PRs:
- ✅ Structure validation
- ✅ Completeness checks
- ✅ Ground truth validation

### Sync to Mothership (`.github/workflows/sync-to-mother.yml`)

Automatically syncs approved domains to the mothership repository:
- 🔄 Triggers on merged PRs
- 📦 Syncs domain files
- 🔧 Syncs CLI submodule
- ✅ Creates commit in mothership

### Secret Scanning (`.github/workflows/secret-scan.yml`)

Prevents accidental secret commits:
- 🔒 Scans for API keys, tokens, credentials
- ⚠️ Blocks PRs with detected secrets

## GitHub Secrets Configuration

Required secrets for workflows:

| Secret Name | Purpose | Scope |
|-------------|---------|-------|
| `GH_ACCESS_TOKEN_WORKFLOW` | Authenticate to mothership for syncing | Organization-level |
| `ANTHROPIC_API_KEY` | LLM evaluations (optional) | Organization-level |
| `GCP_WORKLOAD_IDENTITY_PROVIDER` | GCS report uploads (optional) | Organization-level |

### Setting up secrets

```bash
# Organization-level (recommended)
gh secret set GH_ACCESS_TOKEN_WORKFLOW \
  --org Alignerr-Code-Labeling \
  --body "ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"

# Or repository-level
gh secret set GH_ACCESS_TOKEN_WORKFLOW \
  --body "ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
```

## Git Submodules

This template includes the CLI as a git submodule.

### Working with submodules

```bash
# Initialize submodules (first time)
git submodule update --init --recursive

# Update submodules to latest versions
git submodule update --remote --merge

# Check submodule status
git submodule status
```

## Evaluation Metrics: What to Look For

**Objective**: This is a **tough benchmark** designed to generate model failures and identify capability gaps. High failure rates are expected and desired.

### ✅ Good Signs (High-Quality Benchmark):

✅ **High model failure rate** (50-90% failure) - tasks are appropriately challenging  
✅ **Zero evaluation errors** - all tasks execute cleanly  
✅ **100% ground truth confidence** - every expected output is verified and reproducible  
✅ **Consistent failure patterns** - same tasks fail reliably across runs (reproducibility)  
✅ **Clear failure reasons** - tasks fail due to model limitations, not bugs  
✅ **Normal score distribution** - variety of difficulty levels  

### ⚠️ Warning Signs (Needs Investigation):

⚠️ **Pass@1 > 70%** - tasks may be too easy or trivial  
⚠️ **Inconsistent results** - same task passes sometimes, fails others (non-reproducible)  
⚠️ **5-10% evaluation errors** - some infrastructure issues to fix  
⚠️ **Flat score distribution** - all tasks same difficulty  
⚠️ **Unclear failure modes** - can't determine why models fail  

### ❌ Critical Issues (Must Fix Before Merge):

❌ **Pass@1 > 85%** - benchmark is not challenging enough  
❌ **Evaluation errors > 15%** - broken tasks or ground truth issues  
❌ **Ground truth confidence < 95%** - expected outputs are ambiguous or incorrect  
❌ **Non-reproducible results** - same task yields different outcomes across identical runs  
❌ **Missing MCP servers** - required tools not installed  
❌ **Validation failures** - structural or configuration problems  

### Key Principle

> **Model failures are the goal.** We're building a benchmark to identify where models struggle, not to showcase their successes. High confidence ground truth and reproducible task design are paramount.

## Best Practices

1. **Use feature branches**: `domains/{domain-name}/v{version}`
2. **Test locally** before pushing
3. **Keep submodules updated** regularly
4. **Never commit secrets** to git
5. **Follow conventional commits**: `feat:`, `fix:`, `docs:`
6. **Design for difficulty**: Create challenging tasks that expose model limitations
7. **Verify ground truth**: Ensure 100% confidence in expected outputs
8. **Test reproducibility**: Run multiple times to confirm consistent results

## Troubleshooting

### CLI Commands Not Found

**Problem**: Running `alignerr_mcp` or `alignerr` shows "command not found"

**Solutions**:

1. **Use `uv run` (easiest)**:
   ```bash
   uv run alignerr_mcp --help
   ```

2. **Activate the virtual environment**:
   ```bash
   source .venv/bin/activate
   alignerr_mcp --help
   ```

3. **Check your Python environment**:
   ```bash
   which python  # Should point to .venv/bin/python
   uv pip list | grep alignerr  # Should show alignerr-cli
   ```

4. **Reinstall if needed**:
   ```bash
   uv sync --reinstall
   ```

### Submodule Issues

**Problem**: CLI submodule is empty or missing

**Solution**:
```bash
# Initialize and update submodules
git submodule update --init --recursive

# Then reinstall
uv sync
```

### Virtual Environment Conflicts

**Problem**: Using Anaconda or another Python that conflicts with `.venv`

**Solution**: Always use `uv run` to ensure the correct environment:
```bash
uv run alignerr_mcp validate --domain web_search
```

Or explicitly activate the project's virtual environment:
```bash
source .venv/bin/activate
```

### Missing Dependencies

**Problem**: Import errors or missing packages

**Solution**:
```bash
# Full sync with all dependencies
uv sync --all-extras

# Or reinstall everything
rm -rf .venv
uv sync
```

## Support

For questions or issues:
- Check the troubleshooting section in the reference guide
- Contact your team lead
- Create an issue in the mothership repository

## License

[Your License Here]

