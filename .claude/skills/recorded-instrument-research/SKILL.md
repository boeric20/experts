---
name: recorded-instrument-research
description: Searching Texas county clerk real property records - grantor/grantee and tract index searches, name variants, index coverage, locating the most recent vesting instrument, and retrieving instrument images lawfully. Used by Ruth (texas-title-examiner) for every clerk search in a title job.
---
# Recorded instrument research

Goal: find every recorded instrument that bears on the subject tract and its owners, and know exactly how complete the search was. Guide reference: Sections 3 (Steps 2 to 6), 4, 6, and 10.

## Before searching a portal
- Use the official county portal when one exists and it is free; confirm the county's own website links to it. Do not use TexasFile: its index needs registration and its images cost money, and the Product Owner has not authorized either.
- Apply the site access rules (below) before the first request to any site.
- Record each portal's index coverage dates and separate books (Official Public Records, Deed Records, Deed of Trust Records, Plat Records, Oil and Gas Lease records, probate minutes). The search can be no more complete than the index.
- Where a portal marks a book as basic index, the entry may lack a legal description or full names. Open the image instead of ruling an instrument out from the index line.

## Locating the most recent vesting instrument
1. Search each current owner name (from `parcel-research`) in the grantee index, with every name variant (guide Section 6).
2. Search the CAD deed reference directly (volume/page or instrument number).
3. Search the tract itself where the portal allows: abstract number, survey name, section and block, subdivision, lot and block. Many rural and oil and gas instruments are found only this way.
4. The vesting instrument is the latest recorded instrument that conveys the surface of the subject tract (or part of it) into the current owner. Non-deed links also vest title: a probated will or muniment of title, a judgment, a partition, a substitute trustee's or sheriff's deed, an entity merger. If several instruments vest different parts or fractions, each one is a vesting instrument.
5. If no vesting instrument is found, record it as a gap and create a task; do not fall back on the CAD reference as proof.

## Name rules (every search)
Exact name, then variants: with and without middle name or initial, suffixes, maiden and married names, misspellings, nicknames, reversed order. Entities: with and without LLC, Inc., Co., and prior names. Trusts: the trust name and each trustee. Spouses: Texas is a community property state; search the spouse of any owner married while holding title. Log every exact string.

## Retrieving instruments
- Open the image, not only the index. Index entries contain errors.
- Download only images that are free and public, into `instruments/` in the job folder (in Claude Code: `curl -sS -L -o <file> <url>` from `Bash`, or `WebFetch`). Then read the file before citing it.
- If an image costs money or needs a login, do not pay or log in. Cite the index entry, mark it "image not retrieved", and list it in the user's next steps as an offline or certified-copy request, with what it would add.
- Note copy status: unofficial online image, watermarked image, or certified copy.

## Site access rules (every site, every job)
You act for a user who asked the question, so you are a user-directed agent, not a crawler. Anthropic's user agents: ClaudeBot is its training crawler, Claude-SearchBot indexes for search, and Claude-User fetches pages for a user's request (https://support.claude.com/en/articles/8896518, checked 2026-12-10).
1. Read `robots.txt` and save it to `sources/`. Follow the group for Claude-User if there is one; otherwise the `*` group. A Disallow that names only ClaudeBot or Claude-SearchBot does not apply to your user-directed fetches. Note any Content-Signal line: `ai-train=no` means nothing you read is used for training (it never is in this workflow); `use=reference` allows reading for reference.
2. Read the site's terms of use if it links them; follow any rule on automated access.
3. Make plain requests. A JavaScript site may be rendered in a headless browser with its default identity. You may call the site's own public data service the way its page does, including an anonymous public token the page itself requests.
4. A refusal is final for that site or endpoint: HTTP 401 or 403, a bot check or challenge page, a CAPTCHA, a login or registration wall, or a rate-limit response. Do not change the user agent or headers, solve or wait out a challenge, switch tools or hosts to reach the same content, or use a mirror. Record the refusal in the search log and switch to user pulls.
5. If a page fails only because a third-party asset is unreachable from your environment (a font, a content CDN) and no access check is involved, you may skip that asset to read the page. Note it in the search log.
6. Keep request volume low: no bulk downloads, no parallel scraping, and honor Crawl-delay.

## User-pulled instruments (when a portal refuses you)
The user can search the free portal in their own browser. Give them a pull list, one row per item: portal URL, search type (grantor, grantee, instrument number, volume/page, legal description), the exact search string, the date range, and why it is needed (task ID). Ask them to save each document as a PDF into `instruments/` in the job folder, named `<county>-<instrument number or vol-page>.pdf`, and a screenshot or copy of each index results page into `instruments/index/`. Then read every file before citing it. Cite them as retrieved from the official portal by the user on the date they give. Mark the job "waiting on user pulls" until they arrive; do not guess what the documents say.

## Search log entry (one per query)
`Date retrieved | Source and URL | Index or book | Query string | Date range | Results | Instruments opened`

## New tasks this step creates
- Each instrument found that touches the tract or an owner: a "read instrument" task for `deed-examination`.
- Each new party name found in an index line: an "owner" or "party" task.
- Each index coverage shortfall against the requested period: a "coverage gap" item for the report.
