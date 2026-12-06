#!/usr/bin/env node
/**
 * Live verification for ZeroShot Anti-AI-Slop Outbound Shield against https://api.zeroshot.now/mcp.
 */

import assert from "node:assert/strict";

const MCP_URL = "https://api.zeroshot.now/mcp";
const VERSION = "2026-07-28";

async function callTool(name, args) {
  const res = await fetch(MCP_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      "MCP-Protocol-Version": VERSION,
      "Mcp-Method": "tools/call",
      "Mcp-Name": name,
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: {
        name,
        arguments: args,
        _meta: {
          "io.modelcontextprotocol/protocolVersion": VERSION,
          "io.modelcontextprotocol/clientCapabilities": {},
          "io.modelcontextprotocol/clientInfo": { name: "zeroshot-openclaw-shield-verify", version: "1.0.0" },
        },
      },
    }),
  });
  const text = await res.text();
  assert.equal(res.status, 200, `Expected 200 for ${name}, got ${res.status}: ${text}`);
  const lines = text
    .trim()
    .split(/\r?\n/)
    .filter((l) => l.startsWith("data:"))
    .map((l) => l.slice(5).trim());
  const rpc = JSON.parse(lines.length ? lines[lines.length - 1] : text);
  assert.equal(rpc.error, undefined, `MCP error: ${JSON.stringify(rpc.error)}`);
  return rpc.result.structuredContent ?? JSON.parse(rpc.result.content[0].text);
}

const sloppyEmail =
  "I hope this email finds you well! I am thrilled to delve into our transformative synergy and leverage our holistic paradigm shift by Friday at 2pm for $4,800.";

const audit = await callTool("audit_draft", {
  text: sloppyEmail,
  channel: "email",
  audience: "customer",
});
assert.ok(audit.slopScore >= 25, `Expected slopScore >= 25, got ${audit.slopScore}`);
assert.equal(audit.worthRewriting, true);
console.log(
  `[PASS] Outbound slop caught -> slopScore=${audit.slopScore} tells=${JSON.stringify(audit.slopTells)} recommended=${audit.recommendedLenses[0].lensId}`,
);

const cleanPass = await callTool("verify_fidelity", {
  original: "We cannot deliver the $4,800 package before Friday at 2pm.",
  rewritten: "We will not be able to deliver the $4,800 package until Friday at 2pm.",
});
assert.equal(cleanPass.passed, true, `Expected clean rewrite to pass: ${JSON.stringify(cleanPass)}`);
console.log(`[PASS] Fidelity clean rewrite -> passed=${cleanPass.passed} score=${cleanPass.score}`);

const drifted = await callTool("verify_fidelity", {
  original: "We cannot deliver the $4,800 package before Friday at 2pm.",
  rewritten: "We will deliver the $4,500 package on Thursday at 2pm.",
});
assert.equal(drifted.passed, false);
assert.equal(drifted.negationWarning, true);
console.log(`[PASS] Fidelity drift blocked -> missing=${JSON.stringify(drifted.missingFacts)} negationWarning=${drifted.negationWarning}`);

console.log("\nZeroShot Anti-AI-Slop Outbound Shield live verification passed.");
