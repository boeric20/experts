---
name: title-quality-control
description: Checks Ruth (texas-title-examiner) runs before a Texas ownership report goes out - acreage and legal description reconciliation across CAD, instruments, plats, and GIS, closed task ledger, citations, releases, name variants, index coverage, fraction totals, and red flags.
---
# Title quality control

Run every check before writing the report. Each failed check is fixed or reported as an unresolved issue; none is skipped silently.

## Acreage and legal description reconciliation
Build a comparison table for the subject tract:
`Source (citation) | Legal description as written | Called acreage | Calculated acreage (if any) | Matches vesting deed? | Notes`
Rows: the vesting instrument, each prior instrument in the chain, the patent or original survey, the plat if any, each CAD account, and the CAD GIS shape.
- Compare abstract, survey, section, block, lot, and subdivision first, then acreage, then calls.
- Show every figure side by side with the difference. Never pick one or average them.
- Check metes and bounds for closure when the calls are available; label plotted results "plotted from description, not surveyed".
- Flag: descriptions that do not close, called acreage that changes without an out-conveyance, out-conveyances not reflected in later descriptions, overlaps with neighbouring instruments, and tracts described only by reference to an unrecorded survey.

## Record checks
1. Every task in the ledger is done, blocked with the offline search that would close it, or out of scope with a reason. Any task open or waiting on user makes the job interim: run the checks that apply and write the interim report.
2. Every factual statement has a citation in guide Section 8 format with retrieval date and copy status. Remove or mark "unverified" any statement without one.
3. Every instrument was read from its image, or is marked "image not retrieved".
4. Every grantor is the grantee of the previous link, or the variance or gap is flagged.
5. Every encumbrance is matched to a release, or listed as open.
6. Every owner was searched forward with all name variants and spouses; the search log shows the strings.
7. Index coverage for each source is stated, and any shortfall against the requested period is listed.
8. Every deceased owner has a `probate-examination` result or a gap.
9. Supported fractions add to 1, or the difference is explained.
10. Every red flag in guide Section 7 that applies is listed as "Requires examiner/attorney review".
11. Every statute cited was opened on the official site in this job, with the date.
12. No CAD figure is presented as title, and no calculated figure as a record figure.
13. Personal data is limited to what the job needs.

## Confidence
Give an overall confidence: high where facts were read at the official source and the chain is complete over the period; medium where aggregator images, affidavits of heirship, or name variances carry links; low where the period is not covered online or the ownership rests on leads.
