#!/usr/bin/env node
/**
 * verisbom-mcp v0.1.1 — Zero-dependency stdio JSON-RPC 2.0 MCP Server
 * Tools:
 *   1. check_repo_cra_readiness      -> GET https://verisbom.com/api/check?repo=<owner/repo>&ref=mcp
 *   2. generate_openvex_statement    -> Offline deterministic OpenVEX v0.2.0 JSON generator
 *   3. get_cra_annex_vii_checklist   -> Offline EU CRA Regulation (EU) 2024/2847 Annex VII & Art. 14 checklist
 *
 * Non-Notified-Body & Non-Legal-Counsel Notice:
 * VeriSBOM provides automated technical evidence only — NOT an EU Notified Body or legal counsel.
 */

import readline from "node:readline";

const SERVER_INFO = { name: "verisbom-mcp", version: "0.1.2" };
const PROTOCOL_VERSION = "2024-11-05";
const API_BASE = "https://verisbom.com/api/check";
const DISCLAIMER =
  "Non-Notified-Body & Non-Legal-Counsel Notice: VeriSBOM provides automated technical SBOM, OSV.dev, CISA KEV, and SPDX evidence only. It is NOT an EU Notified Body, NOT legal counsel, and does NOT issue CE marking.";

const VALID_VEX_JUSTIFICATIONS = [
  "component_not_present",
  "vulnerable_code_not_present",
  "vulnerable_code_not_in_execute_path",
  "vulnerable_code_cannot_be_controlled_by_adversary",
  "inline_mitigations_already_exist"
];

const TOOLS = [
  {
    name: "check_repo_cra_readiness",
    description:
      "Run a live 15-second EU CRA, OSV.dev, CISA KEV, and SPDX license clearance check against a public GitHub repository (or live sample) using VeriSBOM's keyless API.",
    inputSchema: {
      type: "object",
      properties: {
        repo: {
          type: "string",
          description: "Public GitHub repository in owner/repo format (e.g., expressjs/express)"
        },
        sample: {
          type: "string",
          enum: ["cra-clean", "cra-kev-alert"],
          description: "Optional live sample instead of repo"
        }
      }
    }
  },
  {
    name: "generate_openvex_statement",
    description:
      "Generate a standards-compliant OpenVEX v0.2.0 JSON statement for EU CRA Art. 14 / enterprise procurement vulnerability triage.",
    inputSchema: {
      type: "object",
      required: ["cveId", "productPurl", "status"],
      properties: {
        cveId: { type: "string", description: "CVE or GHSA identifier (e.g. CVE-2025-29927)" },
        productPurl: { type: "string", description: "Product Package URL (e.g. pkg:npm/acme-app@2.4.0)" },
        status: {
          type: "string",
          enum: ["not_affected", "affected", "fixed", "under_investigation"]
        },
        justification: {
          type: "string",
          enum: VALID_VEX_JUSTIFICATIONS,
          description: "Required when status is not_affected"
        },
        impactStatement: { type: "string", description: "Human-readable engineering rationale" },
        author: { type: "string", description: "Authoring team or organization name" }
      }
    }
  },
  {
    name: "get_cra_annex_vii_checklist",
    description:
      "Return the structured EU Cyber Resilience Act (Regulation (EU) 2024/2847) Article 14 & Annex VII technical evidence checklist with verified 2026-2027 enforcement dates.",
    inputSchema: {
      type: "object",
      properties: {
        includeFda524b: {
          type: "boolean",
          description: "Include US FDA Section 524B medical device SBOM cross-mapping"
        }
      }
    }
  }
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

async function handleToolCall(name, args = {}) {
  if (name === "check_repo_cra_readiness") {
    if (!args.repo && !args.sample) {
      throw new Error("Provide either 'repo' (owner/repo) or 'sample' (cra-clean | cra-kev-alert).");
    }
    const url = new URL(API_BASE);
    if (args.repo) url.searchParams.set("repo", String(args.repo));
    if (args.sample) url.searchParams.set("sample", String(args.sample));
    url.searchParams.set("ref", "mcp");
    const res = await fetch(url.toString(), {
      headers: { Accept: "application/json", "User-Agent": "verisbom-mcp/0.1.0" }
    });
    const body = await res.json();
    if (!res.ok) throw new Error(`VeriSBOM API HTTP ${res.status}: ${body?.error || "request failed"}`);
    return {
      content: [{ type: "text", text: JSON.stringify({ ...body, report_url: ((u) => u.includes("ref=") ? u : u + (u.includes("?") ? "&" : "?") + "ref=mcp")(body.passUrl || body.report_url || "https://verisbom.com/"), upgrade_url: "https://verisbom.com/?ref=mcp#pricing" }, null, 2) }]
    };
  }

  if (name === "generate_openvex_statement") {
    const { cveId, productPurl, status, justification, impactStatement, author } = args;
    if (!cveId || !productPurl || !status) {
      throw new Error("Missing required fields: cveId, productPurl, status.");
    }
    if (status === "not_affected") {
      if (!justification) {
        throw new Error(`justification is required when status is "not_affected". Must be one of: ${VALID_VEX_JUSTIFICATIONS.join(", ")}`);
      }
      if (!VALID_VEX_JUSTIFICATIONS.includes(justification)) {
        throw new Error(`Invalid justification. Must be one of: ${VALID_VEX_JUSTIFICATIONS.join(", ")}`);
      }
    }
    const now = new Date().toISOString();
    const stmt = {
      vulnerability: { name: String(cveId) },
      products: [{ "@id": String(productPurl) }],
      status: String(status),
      ...(status === "not_affected"
        ? {
            justification,
            ...(impactStatement ? { impact_statement: String(impactStatement) } : {})
          }
        : {}),
      ...(status !== "not_affected" && impactStatement ? { action_statement: String(impactStatement) } : {})
    };
    const doc = {
      "@context": "https://openvex.dev/ns/v0.2.0",
      "@id": `https://verisbom.com/vex/${Date.now()}`,
      author: author || "Product Security Engineering",
      timestamp: now,
      version: 1,
      statements: [stmt],
      _disclaimer: DISCLAIMER
    };
    return {
      content: [{ type: "text", text: JSON.stringify(doc, null, 2) }]
    };
  }

  if (name === "get_cra_annex_vii_checklist") {
    const checklist = {
      regulation: "Regulation (EU) 2024/2847 (EU Cyber Resilience Act)",
      verifiedMilestones: {
        entryIntoForce: "2024-12-10",
        article14Enisa24hReporting: "2026-09-11 (IN FORCE NOW)",
        fullComplianceAnnexVIIAndCeMarking: "2027-12-11"
      },
      items: [
        {
          id: "cra-art-14-enisa",
          article: "Article 14(2)",
          requirement: "24h early warning + 72h notification to ENISA/CSIRT for actively exploited vulnerabilities",
          verification: "Daily CISA KEV / OSV.dev correlation with UTC 24h & 72h deadline timestamps"
        },
        {
          id: "cra-annex-i-sbom",
          article: "Annex I, Part II (1)",
          requirement: "Machine-readable SBOM (CycloneDX 1.6 or SPDX 2.3/3.0) covering top-level dependencies",
          verification: "Validate pinned versions, purl identifiers, and SPDX licenses via https://verisbom.com"
        },
        {
          id: "cra-annex-i-vuln",
          article: "Annex I, Part II (2)-(4)",
          requirement: "Prompt vulnerability remediation, OpenVEX justification, and coordinated vulnerability disclosure",
          verification: "Publish /.well-known/security.txt and attach OpenVEX statements for non-exploitable CVEs"
        },
        {
          id: "cra-annex-vii-dossier",
          article: "Annex VII",
          requirement: "Up-to-date Technical Documentation retained throughout the support period (>=5 years)",
          verification: "Export SHA-256 attested Annex VII dossier (HTML/MD/JSON/CSV/CycloneDX)"
        }
      ],
      ...(args.includeFda524b
        ? {
            fda524bMapping: {
              statute: "US FD&C Act Section 524B",
              requirement: "Premarket machine-readable SBOM (CycloneDX or SPDX) + vulnerability management plan",
              supportedFormats: ["CycloneDX 1.6 JSON", "SPDX 2.3/3.0 JSON"]
            }
          }
        : {}),
      disclaimer: DISCLAIMER
    };
    return {
      content: [{ type: "text", text: JSON.stringify(checklist, null, 2) }]
    };
  }

  throw new Error(`Unknown tool: ${name}`);
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
    return;
  }

  const { id, method, params } = req;
  try {
    if (method === "initialize") {
      send({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: PROTOCOL_VERSION,
          capabilities: { tools: {} },
          serverInfo: SERVER_INFO
        }
      });
    } else if (method === "notifications/initialized") {
      // No response required for notifications
    } else if (method === "tools/list") {
      send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
    } else if (method === "tools/call") {
      const result = await handleToolCall(params?.name, params?.arguments);
      send({ jsonrpc: "2.0", id, result });
    } else if (id !== undefined) {
      send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
    }
  } catch (err) {
    if (id !== undefined) {
      send({
        jsonrpc: "2.0",
        id,
        error: { code: -32603, message: err?.message || String(err) }
      });
    }
  }
});
