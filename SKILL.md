---
name: zeroshot-outbound-shield
description: Anti-AI-Slop Outbound Shield for personal AI agents (OpenClaw, Block Goose, Letta, Codex). Audits outbound emails, Slack messages, SMS, PR descriptions, and client replies via ZeroShot MCP (https://api.zeroshot.now/mcp) to catch AI clichés, passive-aggressive tone risks, and dropped facts before anything leaves your agent.
license: MIT
metadata:
  mcp_server: https://api.zeroshot.now/mcp
  mcp_transport: streamable-http
  mcp_protocol: "2026-07-28"
  homepage: https://zeroshot.now
---

# ZeroShot Anti-AI-Slop Outbound Shield

Before sending ANY outbound message to a human (email, Slack/Discord/Teams, SMS/iMessage, LinkedIn DM, GitHub PR/issue comment, or customer ticket), run this 3-step pre-flight protocol against the remote ZeroShot MCP server (`https://api.zeroshot.now/mcp`).

## Step 1 — Free Pre-Flight Audit (`audit_draft`)

Call `audit_draft` (free, zero-auth) with the candidate text, `channel` (`email`, `slack`, `github`, `linkedin`, `sms`), and `audience` (`executive`, `customer`, `team`, `recruiter`).

- If `slopScore >= 25` OR `toneRisks` has any `high` severity risk OR `worthRewriting === true`, **do not send the raw draft**.
- Inspect `recommendedLenses` (e.g., `polish`, `concise`, `diplomat`, `plainenglish`, `suit`, `pr-description`).

## Step 2 — Rewrite Without AI Slop

Either:
- Call `transform_text` on `https://api.zeroshot.now/mcp` with the recommended `lensId` (using ZeroShot Bearer credits or x402 v2 USDC; `$0` charged if fidelity fails), **or**
- Rewrite locally following the audit checklist (remove flagged `slopTells`, cut filler openers like *"I hope this email finds you well"*, tighten hedging, and match the target channel).

## Step 3 — Free Deterministic Fact Verification (`verify_fidelity`)

Before dispatching the final message, call `verify_fidelity` (free, zero-auth) comparing `original` and `rewritten`:

- Confirm `passed === true`, `missingFacts` is empty, `addedNumbers` is empty, and `negationWarning === false`.
- Never send an outbound message whose numbers, prices, dates, times, URLs, emails, or commitments drifted from the user's intent.

## Recommended Lens Defaults by Channel

| Outbound Channel | Default Lens ID | Secondary Lens ID |
| --- | --- | --- |
| Executive email | `concise` | `suit` |
| Pushback / tough conversation | `diplomat` | `boundary` |
| General anti-slop cleanup | `polish` | `plainenglish` |
| GitHub PR description | `pr-description` | `changelog-entry` |
| Code review comment | `code-reviewer` | `diplomat` |
| Customer support reply | `support-reply` | `clarifier` |
