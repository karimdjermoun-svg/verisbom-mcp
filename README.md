# verisbom-mcp
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-karimdjermoun-svg-verisbom-mcp-cda9568f/badge.svg)](https://www.tensorblock.co/mcp/servers/github-karimdjermoun-svg-verisbom-mcp-cda9568f)


<!-- live-badge-marketplace-mesh -->
[![VeriSBOM Live Trust Badge](https://verisbom.com/badge/verisbom.com.svg)](https://verisbom.com/badges) [![GitHub Marketplace](https://img.shields.io/badge/GitHub%20Marketplace-VeriSBOM%20EU%20CRA%20Action-2088FF?logo=githubactions&logoColor=white)](https://github.com/marketplace/actions/verisbom-eu-cra-sbom-clearance-check)

> **Embed your own live badge:** [Generate a free SVG trust badge at verisbom.com/badges](https://verisbom.com/badges) · **CI/CD Gate:** [Install from GitHub Marketplace](https://github.com/marketplace/actions/verisbom-eu-cra-sbom-clearance-check)
<!-- /live-badge-marketplace-mesh -->


Zero-dependency stdio Model Context Protocol (MCP) server for **EU Cyber Resilience Act (CRA)** & enterprise SBOM clearance via [VeriSBOM](https://verisbom.com).

> **Non-Notified-Body & Non-Legal-Counsel Notice:** VeriSBOM provides automated technical evidence only. It is **NOT** an EU Notified Body, **NOT** legal counsel, and does **NOT** issue CE marking.

## Quick Start

```bash
npx -y verisbom-mcp
```

## Tools Exposed
1. `check_repo_cra_readiness` — Live keyless check via `GET https://verisbom.com/api/check?repo=<owner/repo>&ref=mcp`
2. `generate_openvex_statement` — Offline OpenVEX v0.2.0 JSON generator
3. `get_cra_annex_vii_checklist` — Structured EU CRA (Regulation (EU) 2024/2847) Art. 14 & Annex VII checklist (+ optional FDA 524B mapping)

## Client Configuration (Cursor / Claude Code / Windsurf)

```json
{
  "mcpServers": {
    "verisbom": {
      "command": "npx",
      "args": ["-y", "verisbom-mcp"]
    }
  }
}
```

## Run in CI + Live Badge

Use the matching [verisbom-cli GitHub Action](https://github.com/karimdjermoun-svg/verisbom-cli) to gate CI, and this MCP server (`npx -y verisbom-mcp`) to run the same checks from Cursor, Claude Code, or Windsurf:

```yaml
name: VeriSBOM EU CRA & SBOM Gate
on: [push, pull_request]
jobs:
  verisbom:
    runs-on: ubuntu-latest
    steps:
      - uses: karimdjermoun-svg/verisbom-cli@v0.1.0
        with:
          repo: ${{ github.repository }}
          min-score: "80"
          fail-on-kev: "true"
```

Show a live badge in your README (the image shows the latest stored result for that target, or 'Check Score' if none is stored yet):

```markdown
[![VeriSBOM CRA SBOM rating](https://verisbom.com/badge/verisbom.svg?size=micro)](https://verisbom.com/r/verisbom)
```

Create your own badge at [verisbom.com/badges](https://verisbom.com/badges). VeriSBOM is an automated technical check, not an EU Notified Body and not legal counsel (see notice above).

## Live Research & Free Browser Tools

- **2026 Primary Research:** [OSS CRA Readiness Benchmark](https://verisbom.com/benchmarks/oss-cra-readiness) — Across 75 top OSS repositories, 82.7% declare SPDX licenses and 61.3% ship `SECURITY.md`, yet only **9.3%** publish SBOM release assets.
- **Free Browser Utilities:**
  - [EU CRA Product Classifier](https://verisbom.com/tools/cra-classifier) — Map your product to Default, Important Class I/II, or Critical CRA conformity tiers.
  - [OpenVEX v0.2.0 Generator](https://verisbom.com/tools/openvex-generator) — Create compliant vulnerability exploitability statements in seconds.
- **Live Keyless Scanner:** [verisbom.com](https://verisbom.com) — Instant CRA SBOM, OSV/KEV, and license readiness audit for any public GitHub repo.
