# LBX MCP Universe Template

This is the template repository for creating new domain-specific benchmarks in the LBX MCP Universe framework.

## 🏆 Reference Implementation Included

This template includes a **complete, production-ready example domain**: **`web_search`**

✅ **55 high-quality tasks**  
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
- ✅ Creates virtual environment
- ✅ Installs Alignerr CLI from submodule (editable mode)
- ✅ Installs all CLI dependencies (embedded mcpuniverse, LLM providers, etc.)
- ✅ Installs template dependencies
- ✅ Makes `alignerr` command available

### 3. Activate environment and verify

```bash
source .venv/bin/activate
alignerr --help
alignerr env status
```

### 4. Explore the reference example

```bash
# Check the web_search reference domain
alignerr info --domain web_search
alignerr validate --domain web_search
```

### 5. Create your own domain

```bash
# Create domain structure
alignerr create-domain --name {your-domain}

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
alignerr env setup --category llm

# Install required servers
alignerr servers install google_search

# Validate domain
alignerr validate --domain {your-domain}

# Pass@k validation
alignerr validate --domain {your-domain} --runs 3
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

## Best Practices

1. **Use feature branches**: `domains/{domain-name}/v{version}`
2. **Test locally** before pushing
3. **Keep submodules updated** regularly
4. **Never commit secrets** to git
5. **Follow conventional commits**: `feat:`, `fix:`, `docs:`

## Support

For questions or issues:
- Check the troubleshooting section in the reference guide
- Contact your team lead
- Create an issue in the mothership repository

## License

[Your License Here]

