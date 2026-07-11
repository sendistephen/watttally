# WattTally — Home Energy Cost Hub

Electricity running-cost calculators built on current EIA state-level residential
rates. This is the **Phase 3 probe site**: 16 pages shipped to measure Google's
response over 28 days before the full build-out.

## Run

```bash
npm install
npm run dev    # http://localhost:3000  (run from THIS directory, not the parent)
npm run build  # must pass before any deploy
```

## Structure

- `lib/rates.ts` — EIA residential ¢/kWh by state (**April 2026** vintage)
- `lib/appliances.ts` — appliance specs + all page prose/FAQs (the content layer)
- `lib/cost.ts` — the single formula every number on the site flows through
- `lib/site.ts` — brand, canonical URL, contact email, data vintage
- `app/cost-to-run/[slug]` — the 8 appliance money pages (SSG)
- `app/ev-charging-cost` — EV page with its own calculator
- `components/CostCalculator.tsx`, `EvCalculator.tsx` — the only client JS on the site

## Before deploy (owner actions)

1. Buy the domain, set `site.url` + `contactEmail` in `lib/site.ts`, rebuild.
2. Work through `REVIEW-CHECKLIST.md` — no page ships unreviewed.
3. Deploy to Vercel (free tier): `vercel` or connect the git repo. All pages are
   static; no env vars needed.
4. Add the domain to Google Search Console, submit `/sitemap.xml`, request
   indexing on all 16 URLs. Add GA4.

## The 28-day probe (pass/fail, from the Phase 3 plan)

Clock starts at first indexed page. At day 28:
**Pass:** ≥7/11 content pages indexed · ≥500 GSC impressions · ≥3 queries at
avg position ≤30 · ≥15 clicks · ≥70% tier-1 impressions.
**Fail (switch niches):** <200 impressions with normal indexing, or 0 queries in
top 30, or <50% tier-1 share.

## Monthly data refresh

EIA publishes Electric Power Monthly near month-end. Update `lib/rates.ts` and
`RATES_VINTAGE` in `lib/site.ts` from
[Table 5.6.A](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a),
rebuild, redeploy. (Later: automate via the EIA open-data API + scheduled build.)

## Do not (AdSense account protection)

- No ads until AdSense approval — and never on thin/error pages
- No bought traffic, no click prompts, no "support us" near future ad slots
- No mass programmatic rollout on the young domain; state-level pages come
  *after* approval, in reviewed batches
