---
name: recorded-instrument-research
description: Searching Texas county clerk real property records - grantor/grantee and tract index searches, name variants, index coverage, locating the most recent vesting instrument, and retrieving instrument images lawfully. Used by Ruth (texas-title-examiner) for every clerk search in a title job.
---
# Recorded instrument research

Goal: find every recorded instrument that bears on the subject tract and its owners, and know exactly how complete the search was. Guide reference: Sections 3 (Steps 2 to 6), 4, 6, and 10.

## Before searching a portal
- Use the official county portal when one exists and it is free; confirm the county's own website links to it. Do not use TexasFile: its index needs registration and its images cost money, and the Product Owner has not authorized either.
- Read the portal's `robots.txt` and terms first. If it disallows your agent (for example ClaudeBot or anthropic-ai), blocks automated requests, or needs a login, do not use it. Switch to user-pulled instruments (below).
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

## User-pulled instruments (when a portal blocks automated access)
The user can search the free portal in their own browser. Give them a pull list, one row per item: portal URL, search type (grantor, grantee, instrument number, volume/page, legal description), the exact search string, the date range, and why it is needed (task ID). Ask them to save each document as a PDF into `instruments/` in the job folder, named `<county>-<instrument number or vol-page>.pdf`, and a screenshot or copy of each index results page into `instruments/index/`. Then read every file before citing it. Cite them as retrieved from the official portal by the user on the date they give. Mark the job "waiting on user pulls" until they arrive; do not guess what the documents say.

## Search log entry (one per query)
`Date retrieved | Source and URL | Index or book | Query string | Date range | Results | Instruments opened`

## New tasks this step creates
- Each instrument found that touches the tract or an owner: a "read instrument" task for `deed-examination`.
- Each new party name found in an index line: an "owner" or "party" task.
- Each index coverage shortfall against the requested period: a "coverage gap" item for the report.
