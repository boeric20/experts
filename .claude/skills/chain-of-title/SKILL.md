---
name: chain-of-title
description: Building a Texas chain of title - running each link backward to an established research starting point, running every owner forward in the grantor index to the examination date, and finding leases, easements, liens, and other encumbrances with their releases. Used by Ruth (texas-title-examiner).
---
# Chain of title

Goal: an unbroken, cited sequence of links from the research starting point to the current owner, every out-conveyance and encumbrance for each owner's period, and every gap named. Guide reference: Section 3 Steps 3 to 9, Sections 5, 7, and 10.

## Research starting point
Fix it at intake and state it in the report. In order of preference:
1. The user's stated start (a date, a number of years, or "back to sovereign").
2. A prior title opinion, title policy, or abstract the user provides as a starting point. Record what it covers; you rely on it as stated, you do not re-examine it.
3. Sovereignty of the soil: the patent from the State or Republic of Texas (GLO record).
If the online index starts later than the starting point, the chain is reported as incomplete from the starting point to the index start, with the offline search that would close it.

## Backward run
For each link, starting at the vesting instrument:
1. Take the grantor (or decedent, debtor, or prior entity).
2. Search them as grantee, and search the tract, to find how they acquired.
3. Read the acquiring instrument with `deed-examination`.
4. Repeat until the starting point, or a stopping rule in the task ledger applies.
Non-deed links need their own records: probate (`probate-examination`), divorce decree, foreclosure (substitute trustee's deed with notice of sale and trustee appointment), tax suit (judgment and sheriff's or constable's deed), entity merger or conversion, partition.

## Forward run (for every owner in the chain)
Search each owner as grantor from the date they acquired to the date they conveyed; for current owners, to the examination date. Search spouses and name variants too. Read everything that touches the tract:
- Out-conveyances of part of the tract or an undivided interest, and double conveyances
- Deeds of trust, vendor's liens, and their releases, assignments, and extensions
- Oil and gas leases, memoranda, assignments, ratifications, pooling or unit designations, and releases
- Surface leases (wind, solar, data center, grazing) and memoranda, options, and right of first refusal
- Easements and right-of-way: pipeline, power line, road, access, utility, saltwater disposal
- Restrictions, plats, and dedications
- Mineral, royalty, and water conveyances, recorded for completeness even in a surface-only job

## Liens and claims against every owner in the period
Abstracts of judgment, federal and state tax liens, child support liens, mechanic's lien affidavits, HOA liens, lis pendens, and their releases. Courts: re:SearchTX and county and district clerk portals; PACER only with the user's authorization (it charges fees). Entities: Comptroller franchise tax status (free) and Secretary of State filings (fee; ask first). Taxes: every taxing unit, current and prior years.

## Release reconciliation
An encumbrance stays open until a release is found that matches it: same parties or their successors, and the same instrument referenced. A partial release is recorded with what it covers. A lease or easement with a stated term is reported with the term as written; whether it expired is a flag, not a finding.

## Chain table (oldest to newest)
`# | Grantor | Grantee | Instrument type | Date signed | Recorded | Instrument No. or Vol/Pg | Interest conveyed | Reservations | Notes and flags`

## New tasks this step creates
Every grantor without an acquiring instrument, every out-conveyance, every open encumbrance, and every conflicting or overlapping conveyance (wild deed, double conveyance, description overlap) becomes a ledger task.
