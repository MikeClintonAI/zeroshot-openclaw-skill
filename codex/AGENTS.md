# Outbound Communication Shield (Codex Agents)

When drafting PR descriptions, issue comments, release notes, emails, or client messages:

1. Call `audit_draft` via the `zeroshot` MCP server (`https://api.zeroshot.now/mcp`) before finalizing outbound prose.
2. Eliminate all flagged AI-slop tells (`delve`, `tapestry`, `transformative`, `synergy`, `I hope this email finds you well`, etc.) and passive-aggressive phrasing.
3. Run `verify_fidelity` against the original facts (numbers, versions, URLs, dates, prices, negations) to confirm `passed: true` before posting.
4. For terminal workflows without MCP, install `zs` directly:
   ```bash
   curl -fsSL https://zeroshot.now/install.sh | ZEROSHOT_CLI_ONLY=1 sh
   git diff --staged | zs -l pr-description
   ```
