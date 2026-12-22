# verisbom-mcp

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

## Live Research & Free Browser Tools

- **2026 Primary Research:** [OSS CRA Readiness Benchmark](https://verisbom.com/benchmarks/oss-cra-readiness) — Across 75 top OSS repositories, 82.7% declare SPDX licenses and 61.3% ship `SECURITY.md`, yet only **9.3%** publish SBOM release assets.
- **Free Browser Utilities:**
  - [EU CRA Product Classifier](https://verisbom.com/tools/cra-classifier) — Map your product to Default, Important Class I/II, or Critical CRA conformity tiers.
  - [OpenVEX v0.2.0 Generator](https://verisbom.com/tools/openvex-generator) — Create compliant vulnerability exploitability statements in seconds.
- **Live Keyless Scanner:** [verisbom.com](https://verisbom.com) — Instant CRA SBOM, OSV/KEV, and license readiness audit for any public GitHub repo.
