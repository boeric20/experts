---
name: parcel-research
description: Step 1 of a Texas title research job - retrieve county appraisal district (CAD) records and establish the subject tract - owner as shown, acreage, legal description, deed references, account numbers, GIS shape, mineral accounts. Used by Ruth (texas-title-examiner). CAD data is a lead, never title.
---
# Parcel research: establish the subject tract

Goal: one clear statement of which land is being examined, with every CAD fact cited as a lead to confirm at the county clerk. Guide reference: Section 3 Step 1, Section 4A, Section 4B.

## 1. Find the county's sources
- Assigned counties: use the county table in `knowledge/texas-title-examiner/county-sources-and-citations.md`, and check your agent memory for newer notes on that county.
- Any other county: build its row first (guide Section 4A, "Adding a new county"): Comptroller county directory page, CAD website, who collects taxes and the taxing units, county clerk records search (county website, then `https://<county>.tx.publicsearch.us`), and whether that portal admits you under the site access rules. Report the row and which part of the requested period can be covered online before searching.
- If the tract may cross a county line, repeat for each county.

## 2. Search the CAD
Search by account number first, then legal description, owner name, and address. Prefer a free certified appraisal roll download when the CAD offers one; filter it instead of trusting the site's keyword search. If there is none, use the CAD's public search (its page or its public data service, under the site access rules in `recorded-instrument-research`). If parts of the record are refused (for example exemptions or taxes), record them as not available and move on.
Tax year: cite the latest certified roll year. If a later or preliminary year is shown, record it separately and label it preliminary.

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
- Railroad Commission survey layer cross-check: do not rely on a point query (its search tolerance can return a neighbouring survey). Intersect the CAD parcel shape with the survey polygons and report the percentage of the shape in each survey, labelled "calculated". Name the survey only if one holds most of the shape; flag any part outside the described section.
- Railroad Commission wells and pipelines on or near the tract: API numbers, operators, T-4 permit numbers, status. Positions are approximate.
- University Lands for tracts in its counties (Crane, Pecos, and Upton among them).
- FEMA flood zone only if the purpose needs it.

## New tasks this step creates
- One "vesting instrument" task for each CAD deed reference.
- One "owner" task for each CAD owner name.
- One "tract conflict" task for each mismatch between the user's description, the CAD, and the GIS shape.
- One "easement" task per pipeline system (operator and permit) crossing the tract, one "lease" task if producing wells are on it, and one "disposal easement" task per injection or disposal well. Each is closed by finding the recorded instrument or reported as not found.
- One "owner lead" task for each person or entity that appears only in CAD owner history (not yet in any recorded instrument). It becomes an owner or probate task only when a record shows that person in the chain.

## Never
- Call the CAD owner the record owner. Label it "appraisal record".
- Treat CAD deed history as a citation. It can hold placeholder entries and impossible dates; every reference is confirmed at the clerk.
