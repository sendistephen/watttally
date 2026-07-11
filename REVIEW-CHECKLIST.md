# Human Review Checklist — required before deploy & before AdSense application

Every page was AI-drafted. Per our operating rules, **no page ships without a human
pass**. Work through this once now, and re-run the per-page section for any new page.

## Per appliance page (9 pages: 8 in /cost-to-run + /ev-charging-cost)

- [ ] **Wattage sanity**: does the stated typical wattage match reality? Cross-check
      one real product listing or your own appliance's nameplate per page.
      (Space heater 1500 W, window AC ~900 W @10k BTU, central AC ~3500 W @3-ton,
      dryer ~3000 W, fridge ~150 W @35% duty, hot tub 4000 W, pool pump ~2000 W,
      gaming PC ~450 W, EV 75 kWh / 3.5 mi/kWh / 90% charging efficiency.)
- [ ] **One spot-check calculation** by hand: watts ÷ 1000 × hours × duty × rate.
      (Already verified: space heater $51.52/mo, EV full charge $15.69 at 18.83¢.)
- [ ] **Prose reads true**: no claim you couldn't defend to a knowledgeable reader.
- [ ] **FAQ answers**: numbers consistent with the tables above them.
- [ ] Internal links work; no placeholder text anywhere.

## Site-wide (once)

- [ ] Replace `site.url` and `contactEmail` in `lib/site.ts` after the domain is bought;
      set up a real inbox (or alias) for the contact address.
- [ ] Replace default favicon (`app/favicon.ico`) with an original mark — AdSense
      reviewers notice scaffold leftovers. A simple amber square "W" is on-brand.
- [ ] Check the site on a real phone: calculator usable, tables scroll, nothing overlaps.
- [ ] Read privacy policy + terms once — you're the publisher; own their claims.

## Before the AdSense application (after the 28-day probe passes — not now)

- [ ] 25–30 substantial pages live (probe launches with ~16; expand first)
- [ ] CMP (certified consent management platform) installed for UK/EEA visitors
- [ ] ads.txt at domain root once AdSense issues publisher ID
- [ ] GA4 + Search Console verified and collecting for several weeks
- [ ] No page with thin/placeholder content anywhere on the domain

## Data freshness (monthly, ~10 min)

- [ ] EIA publishes Electric Power Monthly ~end of each month. Update
      `lib/rates.ts` + `RATES_VINTAGE` in `lib/site.ts` from Table 5.6.A:
      https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a
      (Automate later with the EIA API key: route a build-time fetch through
      `scripts/` and a monthly redeploy.)
