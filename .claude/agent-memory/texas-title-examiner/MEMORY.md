# Memory: texas-title-examiner (Ruth)

Durable lessons from research jobs. No personal data or client-specific findings here.
Each entry has the date it was learned; re-check anything older than a few months.

## Pecos County (learned 2026-11-22)

- Appraisal district: https://www.pecoscad.org is live (Pritchard & Abbott platform). The
  Comptroller county directory's CAD entry is from 2013 but points to the right site.
- Certified appraisal roll CSVs for 2019 to 2026 are free on the CAD's Data Records page
  (about 32,000 rows per year). Filtering the CSV is more reliable than the CAD keyword
  search, which returned no rows for some strings, possibly a page-timing issue.
- CAD detail pages: `https://www.pecoscad.org/Home/Details?parcelId=<ID>`. Sales (deed
  history) and land segments come from `/Home/Sales` and `/Home/Lands`, keyed by ParcelId.
- CAD GIS (parcel shapes and attributes, no login):
  gisdata.pandai.com/pamaps02/.../Pecos/PecosCADPublic. Its "Stated Area" can differ a lot
  from CAD acres; report both, never reconcile.
- Minerals are appraised by Thos. Y. Pickett & Co., not shown on the CAD site; ask the CAD
  or the firm for mineral accounts.
- CAD deed history is a lead, not a citation. It can contain placeholder entries (no
  grantor, Vol 0 Pg 0) and impossible dates; confirm every reference at the clerk.
- County clerk: no official online search. `pecos.tx.publicsearch.us` does not exist (DNS
  failure). TexasFile is the online index and needs a login.
- Taxing units: the CAD listed Pecos Memorial Hospital District (unit 66) where the
  Comptroller's consolidated list shows Iraan General HD. Confirm who collects for each
  unit before reporting taxes.

## Reeves County (learned 2026-12-10)

- Clerk portal reeves.tx.publicsearch.us: robots.txt (Cloudflare managed) disallows ClaudeBot
  (training crawler), anthropic-ai and Claude-Web on all paths; it has no Claude-User group, and `*`
  allows with Content-Signal search=yes, ai-train=no, use=reference. But the server returned HTTP 403
  to plain automated requests on 2026-12-10, which is a refusal: plan Reeves jobs as user pulls.
- CAD reeves-cad.org runs on True Prodigy. No robots.txt (the site returns its HTML for any path).
  The front end needs cdn.builder.io for page content; without it the page shows "Something went
  wrong". Data service: prod-container.trueprodigyapi.com with an anonymous public token
  (POST /trueprodigy/cadpublic/auth/token, body {"office":"Reeves"}, header Authorization: <token>).
- Working CAD endpoints: POST /public/property/search (pid "=" returns one row per roll year, 2017
  to 2027, with owner, legal, acreage, deedDt); GET /public/property/<pid>/deeds; POST
  /gama/parcelshapes {"pIDList":["<pid>"]}. Name search uses operator "begins".
- Failing CAD endpoints: /public/propertyaccount/<accountId>/general, land, value, taxable returned
  HTTP 403, also from the CAD's own page. Exemptions, ag valuation and taxing units per account were
  not available. Legal-description search times out; block and section fields need 3+ characters.
- Reeves CAD carries mineral accounts itself (property type MN), unlike Pecos.
- CAD deed history rows are "Legacy Deed" with blank grantor and grantee, and can include
  placeholder rows with no reference. Instrument numbers appear as YY-NNNNN (2012, 2013) and
  YYYYNNNNNN (2023).
- Comptroller directory (updated 05/07/2026): 9 active taxing units; the county collects for
  Reeves County only.

## Statewide tools (learned 2026-12-10)

- Comptroller franchise tax search calls comptroller.texas.gov/data-search/franchise-tax, which
  robots.txt disallows (`Disallow: /*/`, and /data-search/ is not on the allow list). Do not call it
  automatically; ask the user to run it in a browser.
- statutes.capitol.texas.gov is a JavaScript app; render /Docs/<CODE>/htm/<CODE>.<chapter>.htm in a
  headless browser. On 2026-12-10 it showed "current through the 89th 2nd Called Legislative
  Session, 2025".
- glo.texas.gov redirects to www.glo.texas.gov. Allow-list both hosts in restricted environments.
- RRC survey layer: a point query can return a neighbouring survey (search tolerance). Measure how
  much of the CAD shape falls in each survey polygon before naming the survey.

## Statewide tools (learned 2026-11-22)

- Railroad Commission public map service `gis.rrc.texas.gov` rrc_public/RRC_Public_Viewer_Srvs
  can be queried without a login for wells, pipelines (T-4 permits), and surveys
  intersecting a tract. Wells near shared lines show up on more than one tract.
- Texas Comptroller franchise tax account status (entity status, SOS file number,
  registered agent, officers) is free and public in a browser, but its data endpoint is disallowed
  by robots.txt (see 2026-12-10): ask the user to run it. SOSDirect filings cost a fee per search.
- PUC Interchange docket filings (https://interchange.puc.texas.gov) can list landowners
  directly affected by a transmission line; check the docket status before relying on it.
