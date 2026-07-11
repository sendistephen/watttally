/**
 * All running-cost math lives here so every table, calculator, and figure
 * on the site agrees. Formula: kWh = watts/1000 × hours × dutyCycle;
 * dollars = kWh × (¢/kWh) / 100.
 */

export const DAYS_PER_MONTH = 30.4;
export const DAYS_PER_YEAR = 365;

/** Share of wall energy that reaches an EV battery on a Level 1/2 home charger. */
export const CHARGING_EFFICIENCY = 0.9;

export function kwhPerDay(watts: number, hoursPerDay: number, dutyCycle = 1) {
  return (watts / 1000) * hoursPerDay * dutyCycle;
}

export function costPerDay(
  watts: number,
  hoursPerDay: number,
  centsPerKwh: number,
  dutyCycle = 1
) {
  return (kwhPerDay(watts, hoursPerDay, dutyCycle) * centsPerKwh) / 100;
}

export function costPerHour(watts: number, centsPerKwh: number, dutyCycle = 1) {
  return ((watts / 1000) * dutyCycle * centsPerKwh) / 100;
}

export function costPerMonth(
  watts: number,
  hoursPerDay: number,
  centsPerKwh: number,
  dutyCycle = 1
) {
  return costPerDay(watts, hoursPerDay, centsPerKwh, dutyCycle) * DAYS_PER_MONTH;
}

export function costPerYear(
  watts: number,
  hoursPerDay: number,
  centsPerKwh: number,
  dutyCycle = 1
) {
  return costPerDay(watts, hoursPerDay, centsPerKwh, dutyCycle) * DAYS_PER_YEAR;
}

export function fmtUsd(value: number, digits?: number) {
  const d = digits ?? (value < 1 ? 2 : value < 100 ? 2 : 0);
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });
}

export function fmtKwh(value: number) {
  return `${value.toLocaleString("en-US", { maximumFractionDigits: 1 })} kWh`;
}
