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
