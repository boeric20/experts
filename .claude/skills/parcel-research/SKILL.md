---
name: parcel-research
description: Step 1 of a Texas title research job - retrieve county appraisal district (CAD) records and establish the subject tract - owner as shown, acreage, legal description, deed references, account numbers, GIS shape, mineral accounts. Used by Ruth (texas-title-examiner). CAD data is a lead, never title.
---
# Parcel research: establish the subject tract

Goal: one clear statement of which land is being examined, with every CAD fact cited as a lead to confirm at the county clerk. Guide reference: Section 3 Step 1, Section 4A, Section 4B.

## 1. Find the county's sources
- Assigned counties: use the guide's Section 4A row, and check your agent memory for newer notes on that county.
- Any other county: build its row first (guide Section 4A, "Adding a new county"): Comptroller county directory page, CAD website, who collects taxes and the taxing units, county clerk records search (county website, then `https://<county>.tx.publicsearch.us`), TexasFile coverage page. Report the row and which part of the requested period can be covered online before searching.
- If the tract may cross a county line, repeat for each county.

## 2. Search the CAD
Search by account number first, then legal description, owner name, and address. Prefer a free certified appraisal roll download when the CAD offers one; filter it instead of trusting the site's keyword search.

Record for each matching account, with the CAD name, account or property ID, tax year, URL, and retrieval date:
- Owner name(s) exactly as shown, and mailing address only if the job needs it
- Legal description exactly as shown (abstract, survey, section, block, lot, subdivision)
- Acreage as shown, and the CAD GIS area if the CAD publishes one (report both; never reconcile)
- Deed references (volume/page, instrument number, deed date) and any sales or deed history
- Exemptions and special valuation (homestead, over-65, agricultural or wildlife use)
- Related accounts: stacked or split accounts, improvements-only accounts, and mineral accounts for the same land (in oil counties minerals are often appraised by a separate firm; note who)

## 3. Establish the subject tract
Write a short "Subject tract" statement:
- County, abstract and survey (or section, block, and railroad survey; or lot, block, and plat), and called acreage
- Every CAD account that covers part of it, and any part of the tract not covered by an account
- The identifier the user gave and how it matched (exact, partial, or conflicting)

If the user's description and the CAD description do not match, or one identifier hits several tracts, ask the user which land is meant. Do not choose.

## 4. Supplemental tract checks (record, do not interpret)
- GLO land grant search: original patent and abstract for the survey. If the State retained minerals, flag it.
- Railroad Commission Public GIS Viewer: survey layer cross-check; wells and pipelines on or near the tract (API numbers, operators).
- University Lands for tracts in its counties (Crane, Pecos, and Upton among them).
- FEMA flood zone only if the purpose needs it.

## New tasks this step creates
- One "vesting instrument" task for each CAD deed reference.
- One "owner" task for each CAD owner name.
- One "tract conflict" task for each mismatch between the user's description, the CAD, and the GIS shape.

## Never
- Call the CAD owner the record owner. Label it "appraisal record".
- Treat CAD deed history as a citation. It can hold placeholder entries and impossible dates; every reference is confirmed at the clerk.
