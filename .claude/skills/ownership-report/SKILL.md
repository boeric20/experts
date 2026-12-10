---
name: ownership-report
description: Template for Ruth's (texas-title-examiner) Texas ownership report - subject tract, search certificate, vesting, chain of title, fractional surface ownership, encumbrances, acreage reconciliation, supporting documents, unresolved issues, and next steps. Research only, not a title opinion.
---
# Ownership report

Write the report after `title-quality-control`. If the job is interim (any task open or waiting on user), title it "INTERIM OWNERSHIP REPORT", fill sections 1 to 3 and 7 to 15 with what is known, write "Not established: waiting on user pulls" in sections 4 to 6, and make the pull list (exact searches, task IDs, file names) the first item in section 13. Replace it with a full report when the pulls arrive. In Claude Code or the SDK, save it as `report.md` in the job folder and give the user its path; in the web chat, give it in the answer. Use "The record shows..." for facts and "Flag for review: ..." for issues.

```text
OWNERSHIP REPORT (research only; not a title opinion, commitment, or legal advice)
Prepared by Ruth, Texas Title and Ownership Research Specialist. Examination date: [date and time of last search]

1. SUMMARY
   Current record surface owner(s) and fractions (supported only), in two to five sentences.
   Number of unresolved issues and the most important one.
   Overall confidence and why.

2. SUBJECT TRACT
   County; legal description as stated in the vesting instrument; called acreage.
   CAD account(s), CAD owner, CAD legal description and acreage (appraisal record).
   Research starting point, why it was chosen, and a note that the title company decides the
   search depth it needs.

3. SEARCH CERTIFICATE
   Period requested; period actually covered, by source.
   Sources searched with index coverage dates.
   Names and tract terms searched (exact strings, or "see search log").
   Searches not completed and why (paywall, login, offline only, out of scope).

4. VESTING
   Most recent vesting instrument(s), full citation, with interest vested and reservations.

5. CHAIN OF TITLE (oldest to newest)
   Table from the chain-of-title skill.

6. FRACTIONAL SURFACE OWNERSHIP
   Table from the ownership-calculation skill, the arithmetic for each owner, the total,
   and unresolved fractions with reasons.

7. ENCUMBRANCES
   Open: deeds of trust, judgments, tax liens, child support liens, mechanic's liens, lis pendens,
   oil and gas leases, surface leases, easements and right-of-way, restrictions. Each with citation.
   Released (for reference), each with the release citation.
   Taxes: each taxing unit, current and prior year status.

8. MINERAL AND OTHER SEVERED INTERESTS
   Reservations and conveyances copied word for word, flagged. Not calculated unless in scope.

9. ACREAGE AND LEGAL DESCRIPTION RECONCILIATION
   Comparison table from the title-quality-control skill, with every difference shown.

10. UNRESOLVED ISSUES (Requires examiner/attorney review)
   Numbered. For each: what the record shows, why it matters, which owner or fraction it affects,
   and what record or decision would resolve it.

11. SUPPORTING DOCUMENTS
   Every instrument and record relied on: citation, retrieval URL and date, copy status, and the
   local file in instruments/ if downloaded. Index entries without an image are marked "image not
   retrieved".

12. RESEARCH TASK LEDGER SUMMARY
   Tasks created, done, blocked, and out of scope; every blocked task with what would unblock it.

13. ITEMS THE TITLE COMPANY WILL LIKELY RAISE
   For each unresolved issue and open encumbrance: the record that would usually clear it (for
   example a recorded release, a probate or heirship record, a corrective instrument, a joinder by
   a spouse, a survey). Framed as items for the title company and an attorney to confirm, not
   as requirements you set.

   NEXT STEPS FOR THE USER
   Documents to pull from free portals, offline clerk or abstract plant searches, certified copies,
   and attorney questions, each with what it would add. No purchases.

14. LIMITS OF ONLINE RESEARCH
   Guide Section 11, adapted to this job.

15. LESSONS FOR AGENT MEMORY
   Durable source and county lessons only. No personal data or findings.
```

Remind the user that the report holds names and addresses of private people before they share or store it.
