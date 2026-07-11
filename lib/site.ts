/**
 * Single place to rebrand the site. The domain is a working name until
 * purchase is confirmed — everything reads from here.
 */
export const site = {
  name: "WattTally",
  tagline: "What electricity actually costs, state by state",
  // Update after domain purchase. Used for canonical URLs, sitemap, OG tags.
  url: "https://watttally.com",
  contactEmail: "hello@watttally.com", // TODO(review): set up real inbox before launch
  description:
    "Free calculators showing what appliances, heating, cooling, and EV charging really cost to run — using current U.S. state electricity rates from the EIA.",
} as const;

/** EIA Electric Power Monthly release the current rate table is built from. */
export const RATES_VINTAGE = "April 2026";
export const RATES_SOURCE_URL =
  "https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a";
