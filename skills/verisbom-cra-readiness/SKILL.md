---
name: verisbom-cra-readiness
description: Check EU Cyber Resilience Act (CRA) SBOM readiness for a public GitHub repository, draft OpenVEX v0.2.0 vulnerability statements, and walk through the CRA Article 14 and Annex VII technical evidence checklist with the VeriSBOM MCP server. Use before a release, when preparing CRA or SBOM evidence, or when the user asks about SBOM, CISA KEV, OpenVEX, or CRA readiness.
---

# VeriSBOM EU CRA & SBOM readiness

Use the connected `verisbom` MCP server. Only check repositories the user owns or is authorized to assess.

## Which tool to use

| Goal | Tool | Runs |
|:--|:--|:--|
| EU CRA SBOM readiness score for a public repo (`owner/repo`), or a live sample (`cra-clean`, `cra-kev-alert`) | `check_repo_cra_readiness` | Live read-only call to the keyless VeriSBOM API |
| Draft an OpenVEX v0.2.0 statement (`cveId`, `productPurl`, `status`; a `justification` is required when status is `not_affected`) | `generate_openvex_statement` | Locally |
| CRA Article 14 and Annex VII technical evidence checklist (optionally with US FDA Section 524B SBOM cross-mapping) | `get_cra_annex_vii_checklist` | Locally |

## Workflow

1. Run `check_repo_cra_readiness` on the repository the user names. Report the score and grade first, then the findings from most to least severe (for example known-exploited CVEs, missing SBOM release assets, undeclared licenses).
2. For each finding, give the concrete fix the result supports (publish an SBOM, pin or upgrade a dependency, add an SPDX license).
3. When a vulnerability needs a documented triage decision, use `generate_openvex_statement` with the status and justification the user confirms. Never pick `not_affected` on the user's behalf without their rationale.
4. Use `get_cra_annex_vii_checklist` to show which technical documentation items are covered and which are still open.

## How to report results

- Present results as automated technical pre-checks. VeriSBOM is not an EU Notified Body, not legal counsel, and does not issue CE marking.
- If the server or API is unavailable, say so and point to the web checker at https://verisbom.com instead of guessing results.
