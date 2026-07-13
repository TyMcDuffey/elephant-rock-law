# ELEPHANT ROCK LAW — launch build (research-integrated)

Astro 5 static site, Elephant Rock direction (see brand-book.md), built in the
**educational skin** and now upgraded with the full six-run research pack:
R1 keyword/SERP priorities, R2 competitor gaps, R3 citation DNA, R4 pricing
evidence, R5 sitemap-of-record, R6 outreach targets. No fees quoted, no
services offered, disclaimers everywhere, J.D. byline throughout.

## Current sitemap (16 pages, all build-tested)

- `/` — homepage (Lien Clock hero, five tract cards, Launch Letter)
- `/story/` — the four-generations narrative
- `/expungement/` — **statewide hub** (replaces the killed spoke-site plan)
  - `/eligibility/` · `/clean-slate/` · `/process/` · `/costs/` · `/gun-rights/`
- `/guides/` — hub, plus:
  - `/lake-of-the-ozarks-real-estate-attorney/`
  - `/lake-of-the-ozarks-dock-permits/` ← R1 priority #1 (Ameren/662-ft/Denali Summit)
  - `/missouri-contract-for-deed/` ← Contract for Deed Act framework
  - `/contractor-not-paid-missouri/` ← lien + prompt-pay remedies
  - `/lake-of-the-ozarks-bwi/` ← seasonal, pricing-vacuum niche
  - `/lake-of-the-ozarks-short-term-rental-rules/` ← R3 Tier 1 opening
  - `/quiet-title-boundary-disputes/` ← Tier-A litigation cluster
- `/tools/lien-deadline-calculator/` — the working Lien Clock
- `/articles/missouri-clean-slate-law-sb-1421/` — the first-mover piece
- `/404/`

**Migration executed:** `/guides/missouri-expungement/` → 301 → `/expungement/`
via `public/_redirects` (the single approved move from R5's migration table).

## Run + deploy

```bash
npm install
npm run dev      # localhost:4321
npm run build    # static output to dist/
```

Cloudflare Pages: build command `npm run build`, output `dist`. The
`_redirects` file deploys automatically. Bind a KV namespace `LAUNCH_LIST`
for the subscribe function (or point it at your ESP).

## Verify-before-publish list (Ty's items, flagged in-file as EDITOR NOTEs)

- [ ] **SB 1421 enrolled text** — confirm the automatic-expungement scope
      (drug possession/paraphernalia per CCRC + Senate summary; new
      §§610.141–.144) in `/expungement/clean-slate/` and the article
- [ ] **Contract for Deed Act** — confirm RSMo §§442.700–442.746 cites
- [ ] **Hamner R-1 ruling + lodging tax rates** (Camden ~3% / Miller ~5%,
      TCLA remittance) on the STR page
- [ ] **Gun-rights page** — give the federal-carve-out framing your Hemani-era
      read; the page deliberately refuses to harden the federal answer
- [ ] Pricing figures on `/expungement/costs/` against current county schedules

## Brand lock-in (Elephant Rock Law — FINAL)

- [ ] Buy elephantrocklaw.com; update `site` in astro.config.mjs + robots.txt
- [ ] Missouri SOS fictitious-name registration
- [ ] USPTO knockout search (brand-book checklist, ~30 min)
- [ ] Form the professional entity; replace footer `[TBD]`

## Outreach (see outreach-kit.md — ON A CLOCK)

Wave 1 (Kellogg, Quinn, Rosenbaum, Rusch, Bechtold) rides the SB 1421 cycle —
send within days. Built-in second window: the "starts January 1" countdown
story in Nov–Dec 2026. Wave 2 (BDAR, HBA, chambers, Bar Journal) is evergreen.

## ADMISSION DAY — the flip (~30 min)

- [ ] Delete the ribbon block in `src/layouts/Base.astro`
- [ ] Every `J.D.` byline → `Attorney at Law`
- [ ] Person schema jobTitle → Attorney; add `LegalService` (NOT the
      deprecated `Attorney` type) with 26th-Circuit areaServed
- [ ] Publish the real rate card (bands in R4: e.g., expungement F$750/T$1,000/
      P$1,500 + $250 surcharge; DWI F$1,500/T$2,500/P$3,500; BWI F$2,000/
      T$3,000/P$4,500 — the market's first published BWI number)
- [ ] Launch `/practice-areas/` + Camdenton and Osage Beach location pages
      (R5: only those two at admission; Lake Ozark/Versailles/Lebanon phased;
      everything else consolidated regional)
- [ ] GBP (service-area, address hidden) → then directories
- [ ] Reviews route to GBP only — self-hosted stars are ineligible per Google's
      2019 policy, and Rule 4-7.1(c) requires the past-results disclaimer
- [ ] Send the Launch Letter

## Content roadmap (next, in R1 priority order)

1. Easement & lake-access disputes (pairs with quiet title)
2. Construction contracts that protect the builder (feeds Year-2 OGC)
3. Transfer-on-death deed guide (feeds Year-2 estate line)
4. Title company vs. attorney, settled (corrects the SERP's misinformation)
5. Expungement eligibility checker (interactive; hub already teases it)

Internal-linking rules (R5): tools → guides → hub; transactional keywords
anchor ONLY toward their future owner URLs; every page carries the disclaimer
block; author schema everywhere → tymcduffey.com.

## Compliance posture (don't drift)

Educational only until sworn in: no fees quoted as offers, no "hire me," no
individualized answers. "J.D. and legal writer," never "attorney." Anything
that would make the character-and-fitness committee pause is worth less than
any keyword.
