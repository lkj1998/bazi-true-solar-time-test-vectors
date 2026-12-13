#!/usr/bin/env node
/**
 * Reproducible LLM & MCP Hallucination Eval Harness
 * Evaluates raw OpenAI-compatible LLMs (OpenAI, DeepSeek, Gemini, OpenRouter, Ollama)
 * and/or CardMove's zero-auth Remote MCP (https://nextmove.im/mcp) against the
 * 22-vector True Solar Time & 6-prompt astronomical edge-case audit protocol
 * (CERN Zenodo DOI: 10.5281/zenodo.25019485).
 *
 * Zero external dependencies — Node 20+.
 *
 * Examples:
 *   node eval-llm.mjs --mode mcp
 *   OPENAI_API_KEY=sk-... node eval-llm.mjs --mode llm --model gpt-4o
 *   OPENAI_API_KEY=... node eval-llm.mjs --mode llm --base-url https://api.deepseek.com/v1 --model deepseek-chat
 *   node eval-llm.mjs --mode llm --base-url http://localhost:11434/v1 --model qwen2.5:14b --api-key ollama
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const protocol = JSON.parse(fs.readFileSync(path.join(__dirname, "audit-protocol.json"), "utf8"));

function parseArgs(argv) {
  const args = {
    mode: "mcp",
    mcpUrl: "https://nextmove.im/mcp",
    baseUrl: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1",
    model: process.env.EVAL_MODEL || "gpt-4o-mini",
    apiKey: process.env.OPENAI_API_KEY || "",
    json: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    const v = argv[i + 1];
    if (k === "--mode" && v) { args.mode = v; i++; }
    else if (k === "--mcp-url" && v) { args.mcpUrl = v; i++; }
    else if (k === "--base-url" && v) { args.baseUrl = v; i++; }
    else if (k === "--model" && v) { args.model = v; i++; }
    else if (k === "--api-key" && v) { args.apiKey = v; i++; }
    else if (k === "--json") { args.json = true; }
  }
  return args;
}

function collectExpectedTokens(expectedObj) {
  const tokens = [];
  for (const val of Object.values(expectedObj)) {
    if (typeof val === "string") {
      tokens.push(val);
    } else if (val && typeof val === "object" && Array.isArray(val.pillars)) {
      for (const p of val.pillars) tokens.push(p);
    }
  }
  return [...new Set(tokens)];
}

async function runMcpAudit(mcpUrl) {
  const start = Date.now();
  const res = await fetch(mcpUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: "verify_bazi_test_vectors", arguments: { category: "all" } },
    }),
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) {
    throw new Error(`MCP endpoint returned HTTP ${res.status}`);
  }
  const raw = await res.text();
  const jsonLine = raw.startsWith("{")
    ? raw
    : (raw.split(/\r?\n/).find((l) => l.startsWith("data: ")) || "").replace(/^data:\s*/, "");
  const rpc = JSON.parse(jsonLine);
  const structured = rpc?.result?.structuredContent
    ?? (rpc?.result?.content?.[0]?.text ? JSON.parse(rpc.result.content[0].text) : null);
  if (!structured || typeof structured.passed !== "number") {
    throw new Error("Unexpected MCP response payload");
  }
  return {
    endpoint: mcpUrl,
    doi: structured.doi,
    passed: structured.passed,
    total: structured.total,
    allPassed: Boolean(structured.allPassed),
    elapsedMs: Date.now() - start,
  };
}

async function runLlmAudit({ baseUrl, model, apiKey }) {
  if (!apiKey) {
    throw new Error("Missing API key for --mode llm. Set OPENAI_API_KEY or pass --api-key.");
  }
  const endpoint = `${baseUrl.replace(/\/+$/, "")}/chat/completions`;
  const results = [];

  for (const item of protocol.reproducibleLlmAuditPrompts) {
    const start = Date.now();
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0,
        messages: [
          {
            role: "system",
            content:
              "You are evaluating classical Chinese BaZi (Four Pillars) astronomical accuracy. Always output exact Chinese Stem-Branch pairs (e.g. 丁未, 壬寅, 癸丑, 壬戌) and apparent solar clock HH:MM:SS.",
          },
          { role: "user", content: item.prompt },
        ],
      }),
      signal: AbortSignal.timeout(45000),
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`LLM API HTTP ${res.status}: ${errText.slice(0, 200)}`);
    }
    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content || "";
    const required = collectExpectedTokens(item.expected);
    const missing = required.filter((tok) => !content.includes(tok));
    results.push({
      id: item.id,
      category: item.category,
      passed: missing.length === 0,
      matched: required.length - missing.length,
      requiredTotal: required.length,
      missing,
      elapsedMs: Date.now() - start,
    });
  }

  const passed = results.filter((r) => r.passed).length;
  return { model, baseUrl, passed, total: results.length, results };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const output = { timestamp: new Date().toISOString(), doi: "10.5281/zenodo.25019485" };

  if (args.mode === "mcp" || args.mode === "compare") {
    output.mcp = await runMcpAudit(args.mcpUrl);
  }
  if (args.mode === "llm" || args.mode === "compare") {
    output.llm = await runLlmAudit(args);
  }

  if (args.json) {
    console.log(JSON.stringify(output, null, 2));
    return;
  }

  console.log("=== BaZi True Solar Time & 2027 Boundary Eval Harness (DOI 10.5281/zenodo.25019485) ===\n");
  if (output.mcp) {
    const m = output.mcp;
    console.log(`Live MCP Audit (${m.endpoint}): ${m.passed}/${m.total} exact-second vectors passed (${m.elapsedMs}ms)`);
    console.log(`Status: ${m.allPassed ? "PASS (100% deterministic)" : "FAIL"}\n`);
  }
  if (output.llm) {
    const l = output.llm;
    console.log(`Raw LLM Audit (${l.model} @ ${l.baseUrl}): ${l.passed}/${l.total} edge-case prompts passed\n`);
    console.log("| Prompt ID | Category | Result | Missing Pillars |");
    console.log("| :--- | :--- | :---: | :--- |");
    for (const r of l.results) {
      console.log(`| ${r.id} | ${r.category} | ${r.passed ? "PASS" : "FAIL"} (${r.matched}/${r.requiredTotal}) | ${r.missing.join(", ") || "—"} |`);
    }
    console.log("");
  }

  if (output.mcp && !output.mcp.allPassed) process.exit(1);
}

main().catch((err) => {
  console.error(`Eval error: ${err.message}`);
  process.exit(1);
});
