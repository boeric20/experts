# Title research job folders

Ruth (`texas-title-examiner`) writes one folder per research job here when she runs in Claude Code
or through `sdk/ask-ruth.mjs`:

```
title-research/<YYYY-MM-DD>-<county>-<short-tract-name>/
  ledger.md        research task ledger (every task, its source, status, and result)
  search-log.md    every source, query string, date range, and result count
  instruments/     free public instrument images she downloaded and read
  report.md        the ownership report
```

Everything in this folder except this README is ignored by git (see `.gitignore`), because job
folders hold names and addresses of private people and copies of recorded instruments. Back them
up somewhere private if you need to keep them. Do not commit them.
