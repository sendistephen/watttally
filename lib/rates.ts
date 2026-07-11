/**
 * Average residential electricity price by state, cents per kilowatt-hour.
 *
 * Source: U.S. Energy Information Administration, Electric Power Monthly,
 * Table 5.6.A ("Average Price of Electricity to Ultimate Customers by
 * End-Use Sector"), April 2026 data. Refresh monthly — see lib/site.ts
 * RATES_VINTAGE and scripts in README for the update procedure.
 */
export type StateRate = {
  /** USPS two-letter code */
  code: string;
  name: string;
  /** cents per kWh, residential sector */
  centsPerKwh: number;
};

/** National average residential rate, cents/kWh (same EIA table). */
export const US_AVERAGE_CENTS_PER_KWH = 18.83;

export const STATE_RATES: StateRate[] = [
  { code: "AL", name: "Alabama", centsPerKwh: 17.41 },
  { code: "AK", name: "Alaska", centsPerKwh: 27.35 },
  { code: "AZ", name: "Arizona", centsPerKwh: 15.48 },
  { code: "AR", name: "Arkansas", centsPerKwh: 14.16 },
  { code: "CA", name: "California", centsPerKwh: 35.25 },
  { code: "CO", name: "Colorado", centsPerKwh: 16.54 },
  { code: "CT", name: "Connecticut", centsPerKwh: 32.24 },
  { code: "DE", name: "Delaware", centsPerKwh: 18.79 },
  { code: "DC", name: "District of Columbia", centsPerKwh: 25.41 },
  { code: "FL", name: "Florida", centsPerKwh: 15.38 },
  { code: "GA", name: "Georgia", centsPerKwh: 15.37 },
  { code: "HI", name: "Hawaii", centsPerKwh: 46.62 },
  { code: "ID", name: "Idaho", centsPerKwh: 12.7 },
  { code: "IL", name: "Illinois", centsPerKwh: 20.47 },
  { code: "IN", name: "Indiana", centsPerKwh: 17.9 },
  { code: "IA", name: "Iowa", centsPerKwh: 13.86 },
  { code: "KS", name: "Kansas", centsPerKwh: 15.78 },
  { code: "KY", name: "Kentucky", centsPerKwh: 15.02 },
  { code: "LA", name: "Louisiana", centsPerKwh: 14.44 },
  { code: "ME", name: "Maine", centsPerKwh: 28.42 },
  { code: "MD", name: "Maryland", centsPerKwh: 22.07 },
  { code: "MA", name: "Massachusetts", centsPerKwh: 29.45 },
  { code: "MI", name: "Michigan", centsPerKwh: 21.39 },
  { code: "MN", name: "Minnesota", centsPerKwh: 16.39 },
  { code: "MS", name: "Mississippi", centsPerKwh: 16.76 },
  { code: "MO", name: "Missouri", centsPerKwh: 14.01 },
  { code: "MT", name: "Montana", centsPerKwh: 13.9 },
  { code: "NE", name: "Nebraska", centsPerKwh: 13.28 },
  { code: "NV", name: "Nevada", centsPerKwh: 14.29 },
  { code: "NH", name: "New Hampshire", centsPerKwh: 27.24 },
  { code: "NJ", name: "New Jersey", centsPerKwh: 23.53 },
  { code: "NM", name: "New Mexico", centsPerKwh: 15.15 },
  { code: "NY", name: "New York", centsPerKwh: 29.45 },
  { code: "NC", name: "North Carolina", centsPerKwh: 16.25 },
  { code: "ND", name: "North Dakota", centsPerKwh: 12.35 },
  { code: "OH", name: "Ohio", centsPerKwh: 19.49 },
  { code: "OK", name: "Oklahoma", centsPerKwh: 13.31 },
  { code: "OR", name: "Oregon", centsPerKwh: 15.78 },
  { code: "PA", name: "Pennsylvania", centsPerKwh: 21.47 },
  { code: "RI", name: "Rhode Island", centsPerKwh: 28.3 },
  { code: "SC", name: "South Carolina", centsPerKwh: 17.06 },
  { code: "SD", name: "South Dakota", centsPerKwh: 14.52 },
  { code: "TN", name: "Tennessee", centsPerKwh: 14.94 },
  { code: "TX", name: "Texas", centsPerKwh: 16.99 },
  { code: "UT", name: "Utah", centsPerKwh: 13.29 },
  { code: "VT", name: "Vermont", centsPerKwh: 24.56 },
  { code: "VA", name: "Virginia", centsPerKwh: 17.38 },
  { code: "WA", name: "Washington", centsPerKwh: 14.36 },
  { code: "WV", name: "West Virginia", centsPerKwh: 16.06 },
  { code: "WI", name: "Wisconsin", centsPerKwh: 19.21 },
  { code: "WY", name: "Wyoming", centsPerKwh: 14.68 },
];

export const cheapestStates = [...STATE_RATES].sort(
  (a, b) => a.centsPerKwh - b.centsPerKwh
);
export const priciestStates = [...cheapestStates].reverse();

export function rateFor(code: string): StateRate | undefined {
  return STATE_RATES.find((s) => s.code === code);
}
