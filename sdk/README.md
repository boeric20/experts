# Ask Ruth from the command line

A small Node.js script that uses the [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) to load Ruth, the Texas title research agent, ask her one question, and print her answer.

## How it works

- Ruth is the `texas-title-examiner` agent, defined in `../.claude/agents/texas-title-examiner.md`. The same agent answers in the web app. Her research skills are in `../.claude/skills/` (listed in the agent file), her knowledge folder is `../knowledge/texas-title-examiner/`, and her saved lessons are in `../.claude/agent-memory/texas-title-examiner/MEMORY.md`.
- The script runs the SDK with `cwd` set to the repository root and `settingSources: ["project"]`, so the SDK loads agents from the project's `.claude/agents/` folder ([subagents docs](https://code.claude.com/docs/en/agent-sdk/subagents)).
- It sets `agent: "texas-title-examiner"`, so the main conversation runs as Ruth with her system prompt and tool list. Her answer is printed as she wrote it, not summarized by another agent.
- Ruth may use `Read`, `Glob`, `Grep`, `WebSearch`, `WebFetch`, and `Skill` without a prompt. She may write files only in `../title-research/` (her job folders) and in her own memory folder, and may run only `mkdir` and `curl` (to download free public instrument images). Anything else is refused, because nobody is there to approve a prompt.
- For a research job she creates `../title-research/<date>-<county>-<tract>/` with a task ledger, a search log, downloaded instruments, and `report.md`. That folder is ignored by git because it holds personal data.
- The answer goes to stdout. Tool activity (`[ruth] WebSearch ...`) goes to stderr.

## Requirements

- Node.js 18.14 or later.
- An Anthropic API key from https://console.anthropic.com.

The SDK installs a bundled Claude Code binary as an optional dependency. Do not install with `--omit=optional`, or the SDK will report `Native CLI binary for <platform>-<arch> not found`.

## Install

From the repository root:

```bash
cd sdk
```

```bash
npm install
```

## Set your API key

macOS or Linux:

```bash
export ANTHROPIC_API_KEY="sk-ant-your-key-here"
```

Windows PowerShell:

```powershell
$env:ANTHROPIC_API_KEY = "sk-ant-your-key-here"
```

The SDK reads the key from the environment. It does not load `.env` files. Do not commit your key.

## Run

Ask a question (from the `sdk/` folder):

```bash
node ask-ruth.mjs "Who is the record owner of Sanders Circle S Ranch in Haskell County, TX, and what are the vesting deed references?"
```

Or through npm (note the `--`):

```bash
npm run ask -- "What online records cover Haskell County before 1988?"
```

Save the answer to a file and keep the tool log on screen:

```bash
node ask-ruth.mjs "your question" > answer.md
```

## Check that Ruth loads (no API call, no key needed)

```bash
npm run check
```

Expected output ends with `Ruth loaded: ...` and `OK`. The check starts an SDK session without sending a prompt, asks the SDK which agents it loaded, and confirms `texas-title-examiner` is among them.

## Notes

- A full title search is recursive: every new owner, referenced deed, probate, or conflicting conveyance becomes another task, so a job can take hundreds of tool calls and a long time, and it bills against your API key. The script stops after 150 turns by default; change it with `--max-turns`, for example `node ask-ruth.mjs --max-turns 300 "..."`. If a run stops early, the ledger in the job folder shows what is still open.
- Ruth does not log in, pay, or solve CAPTCHAs. Instruments behind TexasFile or other paid portals are listed in the report's next steps instead of downloaded.
- Ruth's answers are research, not a title opinion or legal advice.
- Reports can contain names of private individuals. Handle saved answers accordingly.
