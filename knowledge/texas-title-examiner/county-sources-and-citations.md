# County sources, red flags, and citation format

Source: Texas Title Examiner Agent Guide v1.2 (November 2026), Sections 4A, 7, 8, and 11, condensed,
with corrections from Ruth's research jobs through 2026-12-10. Checked against the guide on
2026-12-10. The full guide (text and PDF) is in `docs/reference/`. Where this file and the guide
differ, this file is newer.

## Changes from the guide
- TexasFile is not used (Product Owner decision, 2026-12-10): its index needs registration and its
  images cost money. Where the guide says "TexasFile", read "offline clerk search or user pull".
- Reeves clerk portal: the guide says "use the official portal first". In the 2026-12-10 test it
  refused automated requests (HTTP 403), so Reeves deed research runs as user pulls.
- No purchases of any kind (TexasFile, PACER, SOSDirect, certified copies) without the Product
  Owner's written approval.

## Assigned counties (guide 4A, verified 2026-11-22)

| County (seat) | Official clerk online search | Online index note (guide, from TexasFile coverage pages) | Appraisal district | Who collects property tax |
| --- | --- | --- | --- | --- |
| Callahan (Baird) | None found | Index from 1876; Deed Records Vol. A to 36 (1876 to 1926) basic index only | https://www.callahancad.org | County tax assessor-collector for county, cities, and Baird, Clyde, Cross Plains, Eula ISDs; other ISDs separately |
| Haskell (Haskell) | None found | Index from 01/01/1988 only | https://www.haskellcad.com | Not the county; check the CAD |
| Throckmorton (Throckmorton) | None found | Index from 09/27/1994 only | https://www.throckmortoncad.org | Not the county; check the CAD |
| Pecos (Fort Stockton) | None found | Index from 1862; Deed Records 1862 to 1920 basic index only | https://www.pecoscad.org | County tax assessor-collector for county, three ISDs, Fort Stockton, groundwater district |
| Reeves (Pecos) | https://reeves.tx.publicsearch.us (official; refuses automated requests, use user pulls) | Index from 1874; Deed Records Vol. A to 36 (1874 to 1912) basic index only | https://reeves-cad.org | County collects only its own tax; 9 active units (Comptroller, updated 05/07/2026) |
| Upton (Rankin) | None found | Index from 01/01/1984 only | https://www.uptoncad.org (office in McCamey) | Not the county; check the CAD |
| Crane (Crane) | None found | Index from 1888; plats only 1907 to 09/28/2018 | http://www.cranecad.org | County tax assessor-collector for county, Crane ISD, City of Crane, hospital district; check Crane County Water District and ESD #1 separately |

Notes:
- With no free online clerk index, deed research in Callahan, Haskell, Throckmorton, Pecos, Upton,
  and Crane is an offline clerk search or an abstract company order. Say so at intake.
- Where an online index starts after the research starting point, the chain is incomplete for that
  range; report it in the search certificate.
- "None found" means not found online in November 2026. Before each job, check the county's own
  website for a records search link and try `https://<county>.tx.publicsearch.us`.
- Do not put a clerk phone number or address in a report unless you took it from the county's own
  website during the job.
- University Lands covers tracts in Crane, Pecos, and Upton (not Reeves); check it first there.

## Red flags (guide 7): report each as "Requires examiner/attorney review"
Gap in the chain; legal description mismatch; death of an owner with no probate or recorded
heirship evidence; divorce with no decree or partition deed; deed by an entity not in existence or
forfeited when signed; deed signed under a power of attorney (find the recorded POA); unreleased deed
of trust, judgment, tax lien, or lis pendens; wild deed; foreclosure deed; tax or sheriff's deed;
mineral reservations or severed minerals; affidavits of adverse possession, boundary agreements, or
corrective deeds; bankruptcy of an owner in the period; index coverage that does not reach the start
of the requested period.

## Citation format (guide 8, with additions)
Recorded instrument:
```
[County] County, Texas, Official Public Records, Instrument No. [number] (or Vol. [x], Pg. [y]),
[Instrument type], recorded [MM/DD/YYYY]. Retrieved from [portal and URL] on [date]
[by the user, if user-pulled]. Copy status: [unofficial online image / certified copy].
```
- CAD: [CAD name], Property ID [x] (Account [y]), [tax year] record, retrieved [date] from [URL].
  Cite the latest certified tax year; if a later year is shown, add "preliminary" and its year.
- Map or data service: [publisher], [layer or endpoint], query [the parameters used], retrieved
  [date]. Mark any area or overlap you computed "calculated".
- Court: [Court], Cause No. [x], [style], [document], filed [date], retrieved from [source] on [date].
- Statute: Tex. [Code] § [x], text read on [date] at https://statutes.capitol.texas.gov; site shows
  current through [session shown on the site].
- Entity: [agency], [entity name], File No. [x], status [x], retrieved [date] [by the user, if run
  in a browser].
- Never cite a source you did not open. If an index entry exists but the image was not retrieved,
  cite the index entry and say "image not retrieved".

## Limits of online research (guide 11): state these in every report
Older records are often not indexed or imaged online. Unrecorded matters (possession, unrecorded
leases, encroachments, unfiled contractor claims) are not found by a record search; a survey and
inspection cover them. Online copies are unofficial. Court portals do not cover every county or year.
