#!/usr/bin/env node
// Ask Ruth, the Texas title research agent, a question and print her answer.
//
// Ruth is the texas-title-examiner agent, defined in
// ../.claude/agents/texas-title-examiner.md, with her skills in ../.claude/skills/ and her
// knowledge folder in ../knowledge/texas-title-examiner/. The SDK loads the agent from the
// project's .claude/ directory (settingSources: ["project"]) and runs the main conversation
// as Ruth, so her system prompt, skills, tool list, and model apply directly and her own
// words are printed. Research jobs are written to ../title-research/ (ignored by git).
//
// Usage:
//   node ask-ruth.mjs "your question"
//   node ask-ruth.mjs --max-turns 200 "your question"   # default 150
//   node ask-ruth.mjs --check     # load Ruth and list agents; no API call

import { query } from "@anthropic-ai/claude-agent-sdk";
import { existsSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const AGENT_NAME = "texas-title-examiner";
const PROJECT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const AGENT_FILE = join(PROJECT_ROOT, ".claude", "agents", `${AGENT_NAME}.md`);
const KNOWLEDGE_DIR = join(PROJECT_ROOT, "knowledge", AGENT_NAME);
// Tools Ruth may use without a permission prompt. Anything not listed is refused, because this
// script runs without anyone to approve a prompt. File edits are limited to her job folders and
// her own memory; shell commands to making folders and downloading public instrument images.
const RUTH_TOOLS = [
  "Read",
  "Glob",
  "Grep",
  "WebSearch",
  "WebFetch",
  "Skill",
  "Edit(./title-research/**)",
  "Write(./title-research/**)",
  `Edit(./.claude/agent-memory/${AGENT_NAME}/**)`,
  `Write(./.claude/agent-memory/${AGENT_NAME}/**)`,
  "Bash(mkdir:*)",
  "Bash(curl:*)",
];
const DEFAULT_MAX_TURNS = 150;

function fail(message) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

function checkFiles() {
  if (!existsSync(AGENT_FILE)) fail(`agent file not found: ${AGENT_FILE}`);
  if (!existsSync(KNOWLEDGE_DIR)) fail(`knowledge folder not found: ${KNOWLEDGE_DIR}`);
  return readdirSync(KNOWLEDGE_DIR).sort();
}

const baseOptions = {
  cwd: PROJECT_ROOT,
  settingSources: ["project"], // load .claude/agents/*.md from the project only
  agent: AGENT_NAME,           // run the main conversation as Ruth
  allowedTools: RUTH_TOOLS,
  maxTurns: DEFAULT_MAX_TURNS,
};

// --check: start a session without sending a prompt, ask the SDK which agents it
// loaded, and confirm Ruth is among them. No model call is made.
async function check() {
  const knowledge = checkFiles();
  console.log(`Agent file:       ${AGENT_FILE}`);
  console.log(`Knowledge folder: ${KNOWLEDGE_DIR}`);
  console.log(`Knowledge files:  ${knowledge.join(", ")}`);

  let release;
  const idle = new Promise((r) => (release = r));
  async function* noPrompt() {
    await idle; // keep the input open without sending a message
  }

  const q = query({ prompt: noPrompt(), options: baseOptions });
  try {
    const agents = await q.supportedAgents();
    const ruth = agents.find((a) => a.name === AGENT_NAME);
    console.log(`Agents loaded:    ${agents.map((a) => a.name).join(", ")}`);
    if (!ruth) fail(`the SDK did not load an agent named "${AGENT_NAME}"`);
    console.log(`Ruth loaded:      ${ruth.description}`);
    console.log("OK");
  } finally {
    release();
    q.close();
  }
}

async function ask(question, maxTurns) {
  checkFiles();
  if (!process.env.ANTHROPIC_API_KEY) {
    fail("ANTHROPIC_API_KEY is not set. See sdk/README.md.");
  }

  let answer = null;
  for await (const message of query({ prompt: question, options: { ...baseOptions, maxTurns } })) {
    if (message.type === "assistant") {
      // Show tool activity on stderr so stdout holds only the answer.
      for (const block of message.message.content ?? []) {
        if (block.type === "tool_use") {
          const target = block.input?.file_path ?? block.input?.url ?? block.input?.query ?? block.input?.pattern ?? "";
          console.error(`[ruth] ${block.name} ${target}`.trimEnd());
        }
      }
    } else if (message.type === "result") {
      if (message.subtype === "success") {
        answer = message.result;
      } else {
        fail(`run ended with ${message.subtype}: ${(message.errors ?? []).join("; ")}`);
      }
    }
  }
  if (answer === null) fail("no answer returned");
  console.log(answer);
}

const args = process.argv.slice(2);
if (args.length === 0 || args[0] === "-h" || args[0] === "--help") {
  console.log(
    'Usage: node ask-ruth.mjs [--max-turns N] "your question"\n       node ask-ruth.mjs --check'
  );
  process.exit(args.length === 0 ? 1 : 0);
}

let maxTurns = DEFAULT_MAX_TURNS;
if (args[0] === "--max-turns") {
  maxTurns = Number(args[1]);
  if (!Number.isInteger(maxTurns) || maxTurns < 1) fail("--max-turns needs a whole number");
  args.splice(0, 2);
}

try {
  if (args[0] === "--check") await check();
  else await ask(args.join(" "), maxTurns);
} catch (err) {
  fail(err?.message ?? String(err));
}
