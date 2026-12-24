# Privacy

This plugin runs the open-source `verisbom-mcp` server locally on your machine through `npx`. It needs no account, sign-up, or API key.

## What leaves your machine

- **Installing or starting the server:** `npx` downloads the package from the public npm registry, which sees the download like any other npm install.
- **Live check:** when the agent calls `check_repo_cra_readiness`, the MCP server sends a read-only HTTPS GET request to `https://verisbom.com/api/check`, carrying the repository (or sample name) you or the agent on your behalf passed, plus a `ref=mcp` marker that identifies the request as coming from the MCP server.
- **Generator and checklist tools:** `generate_openvex_statement` and `get_cra_annex_vii_checklist` build their output locally and make no network request.

Requests to the VeriSBOM API are handled under the [VeriSBOM privacy policy](https://verisbom.com/privacy). Like any web request, they expose standard connection data such as your IP address to the receiving server and its hosting provider.

The plugin does not ask for credentials, and it does not read your files except where you pass a target to a tool. Your AI app (Grok Bot, Grok Build, or Cursor) handles prompts and tool results under its own privacy terms.

Do not pass private or confidential repository names to the live check unless you are comfortable sending them to the public API above.

Questions: open an issue at [github.com/karimdjermoun-svg/verisbom-mcp/issues](https://github.com/karimdjermoun-svg/verisbom-mcp/issues) or see [verisbom.com](https://verisbom.com).
