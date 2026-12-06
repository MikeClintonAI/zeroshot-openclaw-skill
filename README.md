<!-- zeroshot-brand-header:start -->
<div align="center">
  <a href="https://zeroshot.now">
    <img src="https://zeroshot.now/logo-512.png" alt="Zero Shot" width="88" height="88" />
  </a>
  <h1>ZeroShot Anti-AI-Slop Outbound Shield</h1>
  <p>
    <a href="https://zeroshot.now"><img src="https://api.zeroshot.now/badge/lenses.svg" alt="Zero Shot 996 Lenses" /></a>
    <a href="https://zeroshot.now/demo"><img src="https://img.shields.io/badge/Try_Live_Demo-zeroshot.now-00e5ff?style=flat&labelColor=0b0f17" alt="Try Live Demo" /></a>
    <a href="https://api.zeroshot.now/mcp"><img src="https://img.shields.io/badge/MCP-Streamable_HTTP-ff2bd6?style=flat&labelColor=0b0f17" alt="Zero Shot MCP" /></a>
  </p>
  <p>
    <a href="https://zeroshot.now"><strong>zeroshot.now</strong></a> ·
    <a href="https://zeroshot.now/demo">Live Demo</a> ·
    <a href="https://zeroshot.now/lenses">996 Lenses</a> ·
    <a href="https://zeroshot.now/setup">Setup</a> ·
    <a href="https://zeroshot.now/agents">MCP &amp; Agents</a>
  </p>
  <p>
    <a href="https://zeroshot.now">
      <img src="https://zeroshot.now/og-zeroshot.png" alt="Zero Shot — Transform text anywhere with one hotkey (Alt+Shift+Z)" width="760" />
    </a>
  </p>
</div>
<!-- zeroshot-brand-header:end -->

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![MCP](https://img.shields.io/badge/MCP-https%3A%2F%2Fapi.zeroshot.now%2Fmcp-00d4aa)](https://api.zeroshot.now/mcp)

Stop personal AI agents from embarrassing you with robotic *"I hope this email finds you well! Let's delve into transformative synergy..."* emails, passive-aggressive Slack replies, or hallucinated dates and dollar amounts.

This skill pack wires **OpenClaw**, **Block Goose**, **Letta**, and **Codex cloud agents** directly into ZeroShot's remote Streamable HTTP MCP server (`https://api.zeroshot.now/mcp`) with **zero local npm installs** and **free zero-auth pre-flight auditing**.

## How the Outbound Shield Works

1. **`audit_draft` (Free, zero-auth):** Scores any outbound draft for AI-slop tells, hedging density, passive-aggressive/blunt tone risks, and clarity (0–100), and picks the highest-fit lens from ZeroShot's 996-lens catalog.
2. **`transform_text` (Optional paid via credits or x402 USDC; `$0` if fidelity fails):** Rewrites the draft with a calibrated lens (`polish`, `diplomat`, `concise`, `plainenglish`, `pr-description`, `support-reply`).
3. **`verify_fidelity` (Free, zero-auth):** Deterministically checks that every number, price, percentage, date, time, URL, email, and negation polarity survived intact before the message leaves your agent.

## Quick Install by Agent Platform

### 1. OpenClaw
Point OpenClaw to [`SKILL.md`](SKILL.md) and [`openclaw/skill.json`](openclaw/skill.json):
```bash
git clone https://github.com/MikeClintonAI/zeroshot-openclaw-skill.git ~/.openclaw/skills/zeroshot-outbound-shield
```

### 2. Block Goose (`extension.yaml`)
Copy [`goose/extension.yaml`](goose/extension.yaml) under `extensions:` in `~/.config/goose/config.yaml`:
```yaml
extensions:
  zeroshot-outbound-shield:
    type: streamable_http
    enabled: true
    uri: https://api.zeroshot.now/mcp
```

### 3. Letta (MemGPT)
Attach `shield_outbound_draft` and `verify_outbound_fidelity` from [`letta/agent_shield.py`](letta/agent_shield.py) as zero-dependency custom tools.

### 4. Codex Cloud & CLI Agents
Append [`codex/config.toml`](codex/config.toml) to `~/.codex/config.toml` and include [`codex/AGENTS.md`](codex/AGENTS.md) in your project instructions.

### 5. Local Terminal CLI (Optional)
```bash
curl -fsSL https://zeroshot.now/install.sh | ZEROSHOT_CLI_ONLY=1 sh
```

## Live Verification

Run the zero-dependency verification script to test the shield live against `https://api.zeroshot.now/mcp`:

```bash
node scripts/verify-shield.mjs
```

## Links

- ZeroShot Home & 996 Lenses: https://zeroshot.now/lenses
- Rewrite Fidelity Benchmark: https://zeroshot.now/research/rewrite-fidelity-benchmark
- x402 + MCP Starter Kit: https://github.com/MikeClintonAI/x402-mcp-agent-starter
