# ELEPHANT ROCK LAW — launch build (research-integrated)

Astro 5 static site, Elephant Rock direction, educational skin, built to the
six-run research pack (R1 keywords, R2 competitor gaps, R3 citation DNA, R4
pricing, R5 sitemap-of-record, R6 outreach). No fees quoted, no services
offered, disclaimers everywhere, J.D. byline throughout.

## Current sitemap (25 pages, all build-tested)

- `/` — homepage (Lien Clock hero, tract cards, question band, Launch Letter)
- `/story/` · `/contact/` · `/privacy/`
- `/expungement/` — statewide hub
  - `/eligibility/` · `/clean-slate/` · `/process/` · `/costs/` ·
    `/gun-rights/` · `/dwi-expungement/`
- `/guides/` — hub, plus:
  - real-estate-attorney · dock-permits (Ameren/662/Denali Summit) ·
    contract-for-deed · contractor-not-paid · bwi · short-term-rental-rules ·
    quiet-title-boundary-disputes · easements-lake-access ·
    buying-a-lake-house · hoa-disputes
- `/tools/lien-deadline-calculator/` — the Lien Clock
- `/articles/missouri-clean-slate-law-sb-1421/`
- `/404/`

Sitewide: breadcrumbs + BreadcrumbList schema (R5), og:image social card,
FAQPage schema on question pages, Person/Article/WebApplication only —
LegalService waits for admission. Migration: /guides/missouri-expungement/
→ 301 → /expungement/ via public/_redirects.

## Run + deploy
```bash
npm install && npm run dev   # localhost:4321
npm run build                # dist/
```
Cloudflare Pages: `npm run build` → `dist`. Bind KV `LAUNCH_LIST` for the
subscribe function. Set up **Cloudflare Email Routing** for
ty@elephantrocklaw.com — the contact page uses it (domain → Email → Routing,
forward to Gmail, free).

## Verify-before-publish (EDITOR NOTEs in-file)
- [ ] SB 1421 enrolled text — scope in /expungement/clean-slate/ + article
- [x] Contract for Deed Act: never became law (HB 296 in 2011 through SB 1594 in 2026); guide corrected Dec 22, 2026
- [ ] Hamner R-1 ruling + lodging tax rates on the STR page
- [ ] Gun-rights federal framing — your read
- [ ] /expungement/costs/ figures vs. county schedules
- [ ] Privacy policy review + contact email live before Wave 1

## Brand lock-in (Elephant Rock Law — FINAL)
- [x] elephantrocklaw.com live on Cloudflare Pages
- [ ] Missouri SOS fictitious-name registration · USPTO knockout search
- [ ] Professional entity at admission; replace footer [TBD]

## Outreach — see outreach-kit.md
Wave 1 rides SB 1421 (send now); second window Nov–Dec ("starts Jan 1"
countdown). Wave 2 (BDAR, HBA, chambers, Bar Journal) evergreen.

## ADMISSION DAY — the flip (~30 min)
Ribbon out · J.D. → Attorney at Law · Person schema jobTitle + LegalService
(not deprecated Attorney type) · publish the R4 rate card (BWI F$2,000/
T$3,000/P$4,500 — market's first published number) · /practice-areas/ +
Camdenton & Osage Beach location pages only · GBP service-area then
directories · reviews to GBP only (Rule 4-7.1(c) disclaimer) · send the
Launch Letter.

## Content roadmap (next, R1 order)
1. Construction contracts that protect the builder (feeds Year-2 OGC)
2. Transfer-on-death deed guide (feeds estate line)
3. Title company vs. attorney, settled
4. Expungement eligibility checker (interactive)
5. County expungement pages (P2)

Internal-linking rules (R5): tools → guides → hub; transactional keywords
anchor only toward their future owner URLs; disclaimer block everywhere;
author schema → tymcduffey.com.

## Compliance posture
Educational only until sworn in. "J.D. and legal writer," never "attorney."
Nothing that would make character-and-fitness pause.
