"""Letta (MemGPT) outbound anti-AI-slop shield tools backed by https://api.zeroshot.now/mcp.

Uses Python standard library only so it can be attached directly as Letta custom tools.
"""

from __future__ import annotations

import json
import urllib.request
from typing import Any

ZEROSHOT_MCP_URL = "https://api.zeroshot.now/mcp"
MCP_PROTOCOL_VERSION = "2026-07-28"


def _mcp_tool_call(name: str, arguments: dict[str, Any]) -> dict[str, Any]:
    payload = json.dumps(
        {
            "jsonrpc": "2.0",
            "id": 1,
            "method": "tools/call",
            "params": {
                "name": name,
                "arguments": arguments,
                "_meta": {
                    "io.modelcontextprotocol/protocolVersion": MCP_PROTOCOL_VERSION,
                    "io.modelcontextprotocol/clientCapabilities": {},
                    "io.modelcontextprotocol/clientInfo": {
                        "name": "zeroshot-letta-shield",
                        "version": "1.0.0",
                    },
                },
            },
        }
    ).encode("utf-8")

    req = urllib.request.Request(
        ZEROSHOT_MCP_URL,
        data=payload,
        method="POST",
        headers={
            "Content-Type": "application/json",
            "Accept": "application/json, text/event-stream",
            "MCP-Protocol-Version": MCP_PROTOCOL_VERSION,
            "Mcp-Method": "tools/call",
            "Mcp-Name": name,
        },
    )
    with urllib.request.urlopen(req, timeout=15.0) as resp:
        raw = resp.read().decode("utf-8").strip()
        if raw.startswith("event:") or raw.startswith("data:"):
            lines = [
                line[5:].strip()
                for line in raw.splitlines()
                if line.startswith("data:") and line[5:].strip()
            ]
            rpc = json.loads(lines[-1])
        else:
            rpc = json.loads(raw)
        result = rpc.get("result", {})
        if "structuredContent" in result:
            return result["structuredContent"]
        content = result.get("content", [])
        if content and content[0].get("text"):
            return json.loads(content[0]["text"])
        return result


def shield_outbound_draft(
    draft: str, channel: str = "email", audience: str = "customer"
) -> str:
    """Audit an outbound message for AI slop, passive-aggressive tone risks, and clarity.

    Args:
        draft: The exact outbound text the agent intends to send.
        channel: Destination channel (email, slack, sms, github, linkedin).
        audience: Target reader (executive, customer, team, recruiter).

    Returns:
        JSON string containing slopScore, clarityScore, toneRisks, and recommendedLenses.
    """
    audit = _mcp_tool_call(
        "audit_draft", {"text": draft, "channel": channel, "audience": audience}
    )
    return json.dumps(audit)


def verify_outbound_fidelity(original: str, rewritten: str) -> str:
    """Deterministically verify no numbers, prices, dates, URLs, or negations drifted.

    Args:
        original: The original user intent or source draft.
        rewritten: The polished outbound message ready to send.

    Returns:
        JSON string with passed (bool), missingFacts, addedNumbers, and negationWarning.
    """
    fidelity = _mcp_tool_call(
        "verify_fidelity", {"original": original, "rewritten": rewritten}
    )
    return json.dumps(fidelity)
