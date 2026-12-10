---
name: ownership-calculation
description: Calculating fractional surface ownership of a Texas tract that is supported by recorded instruments - exact fractions, a cited factor for every step, separate handling of unsupported or disputed interests, and a check that the shares add to the whole. Used by Ruth (texas-title-examiner). A calculation from the record, not a title opinion.
---
# Ownership calculation

Goal: a table of current surface owners and their undivided fractions in which every number traces to a cited instrument. Minerals are not calculated unless the user puts them in scope, and even then any reservation that needs construction is flagged instead.

## Method
1. Start at the research starting point with the whole tract (1/1), or with the fraction the starting instrument vests.
2. Walk the chain forward. At each link, multiply the transferor's fraction by the fraction the instrument conveys, as written. Keep exact fractions (for example 1/3 x 1/2 = 1/6); never round or use decimals for the record figure. A decimal may be shown alongside, labelled "calculated".
3. Show the arithmetic for every owner: `share = factor x factor x ...`, each factor with its citation.
4. Where a tract was divided by metes and bounds instead of by undivided interest, calculate per sub-tract and say so. Do not convert acreage into a fraction of the whole unless an instrument does.
5. Total the supported shares. They must equal 1, or the shortfall or excess is reported.

## What counts as supported
- **Supported**: the fraction comes from recorded instruments or court orders read in this job (deeds, probated wills, distribution deeds, judgments declaring heirship, partition judgments).
- **Supported, subject to review**: the fraction rests on a recorded affidavit of heirship, a name variance, or a recital you could not verify. Show it in the table, flagged.
- **Not supported**: the fraction would depend on intestate succession with no court determination, the character of community or separate property, construction of a reservation, an unrecorded instrument, or a gap. Do not calculate it as ownership. Show the interest as "unresolved" with the reason. If the user asks for an illustration, label it "hypothetical, if the facts and law are as assumed; requires attorney review", list every assumption, and cite the statute text you opened in this job.

## Table
`Owner (as named in the vesting record) | Fraction | Decimal (calculated) | Basis (citations) | Status: supported, subject to review, or unresolved`
Followed by: total of supported shares, unresolved fractions with reasons, and life estates or remainders shown as such (never added to fee shares).

## Checks
- Every factor has a citation; every owner in the table has a vesting record.
- No owner appears twice under name variants.
- Life estates, term interests, and remainders are listed separately.
- Out-conveyances of part of the tract reduce the subject tract, not the fractions, unless the instrument conveys an undivided interest.
