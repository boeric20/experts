---
name: deed-examination
description: Reading and abstracting a recorded Texas instrument (deed, deed of trust, easement, lease, release, affidavit, judgment) - parties, dates, recording data, legal description, granting clause, reservations and exceptions word for word, and prior references that create new research tasks. Used by Ruth (texas-title-examiner).
---
# Deed and instrument examination

Goal: an abstract of each instrument that another examiner could check against the image, plus every lead it contains. Guide reference: Section 3 Step 2, Sections 4B, 7, 8, and 10.

## Abstract fields (record for every instrument read)
- Citation in guide Section 8 format, with portal, URL, retrieval date, and copy status
- Instrument type as titled, and what it actually does if the title differs (flag the difference)
- Date signed, date acknowledged, date recorded, filing number or volume/page
- Grantor(s) and grantee(s) exactly as written, with capacity (individually, as trustee, as executor, as attorney in fact, for an entity by an officer) and marital recitals ("a single man", "joined by spouse")
- Interest conveyed: all, an undivided fraction, a life estate, a remainder, surface only, minerals only
- Legal description exactly as written, including acreage called and any "save and except"
- Reservations and exceptions copied word for word (minerals, royalty, water, easements, life estates, vendor's lien)
- Consideration recital and vendor's lien language
- References to other instruments, plats, surveys, or proceedings
- Signatures and acknowledgment: who signed, whether a notary acknowledgment appears, and anything unusual
- Defects visible on the face (missing signature or acknowledgment, blank fields, inconsistent names, correction language)

## Compare
- Legal description against the CAD description, the user's description, and the previous instrument in the chain. Record matches and mismatches; do not resolve them.
- Grantor against the grantee of the prior link. A mismatch is a gap or a name variance to flag.

## New tasks this instrument creates
- Each prior instrument it references: a "retrieve instrument" task.
- Each grantor: an "acquisition" task (how did they get title).
- Each new party with a continuing interest (reserved life estate, reserved fraction, lienholder, lessee, easement holder): an "interest holder" task.
- A signature by an executor, administrator, trustee, guardian, or attorney in fact: a task to find the appointment, trust, or recorded power of attorney.
- A recital of death, heirship, divorce, or a court cause number: a `probate-examination` or "court proceeding" task.
- A deed of trust, lien, lease, or easement: a "release or expiry" task.

## Never
- Interpret a fractional or mineral reservation ("1/2 of 1/8", "of" versus "in", term interests). Copy it and flag it for attorney review.
- Correct a party name or description to what it "should" say.
