import { STATE_RATES, US_AVERAGE_CENTS_PER_KWH } from "@/lib/rates";
import { costPerMonth, fmtUsd } from "@/lib/cost";
import { RATES_VINTAGE } from "@/lib/site";
import type { Appliance } from "@/lib/appliances";

function hoursLabel(h: number) {
  if (h === 24) return "24 h (always on)";
  if (h < 1) return `${Math.round(h * 60)} min/day`;
  return `${h} h/day`;
}

/** Monthly-cost matrix: hours/day rows × wattage columns, national average rate. */
export function WattageHoursTable({ appliance }: { appliance: Appliance }) {
  return (
    <div className="overflow-x-auto">
      <table className="data-table">
        <caption className="pb-2 text-left text-sm text-ink-soft">
          Monthly cost at the U.S. average residential rate (
          {US_AVERAGE_CENTS_PER_KWH}¢/kWh, {RATES_VINTAGE})
          {appliance.dutyCycle !== 1
            ? `, assuming a ${Math.round(appliance.dutyCycle * 100)}% duty cycle`
            : ""}
        </caption>
        <thead>
          <tr>
            <th scope="col">Usage</th>
            {appliance.wattOptions.map((w) => (
              <th key={w} scope="col" className="num">
                {w.toLocaleString("en-US")} W
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {appliance.hourOptions.map((h) => (
            <tr key={h}>
              <td className="font-medium">{hoursLabel(h)}</td>
              {appliance.wattOptions.map((w) => (
                <td key={w} className="num">
                  {fmtUsd(
                    costPerMonth(w, h, US_AVERAGE_CENTS_PER_KWH, appliance.dutyCycle)
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Cost in every state at the appliance's typical usage. */
export function StateCostTable({ appliance }: { appliance: Appliance }) {
  const rows = [...STATE_RATES].sort((a, b) => a.name.localeCompare(b.name));
  const monthly = (cents: number) =>
    costPerMonth(
      appliance.wattsTypical,
      appliance.defaultHoursPerDay,
      cents,
      appliance.dutyCycle
    );
  const half = Math.ceil(rows.length / 2);
  const columns = [rows.slice(0, half), rows.slice(half)];

  return (
    <div>
      <p className="mb-3 text-sm text-ink-soft">
        Typical usage: {appliance.usageNote}. Rates: EIA, {RATES_VINTAGE}.
      </p>
      <div className="grid gap-x-10 sm:grid-cols-2">
        {columns.map((col, i) => (
          <div key={i} className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">State</th>
                  <th scope="col" className="num">¢/kWh</th>
                  <th scope="col" className="num">Cost / month</th>
                </tr>
              </thead>
              <tbody>
                {col.map((s) => (
                  <tr key={s.code}>
                    <td>{s.name}</td>
                    <td className="num">{s.centsPerKwh.toFixed(2)}</td>
                    <td className="num font-semibold">{fmtUsd(monthly(s.centsPerKwh))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}
