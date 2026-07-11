import type { Metadata } from "next";
import Link from "next/link";
import { APPLIANCES } from "@/lib/appliances";
import { costPerMonth, fmtUsd } from "@/lib/cost";
import { US_AVERAGE_CENTS_PER_KWH } from "@/lib/rates";
import { RATES_VINTAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "What Appliances Cost to Run — Every Calculator",
  description:
    "Running-cost calculators for heaters, air conditioners, dryers, hot tubs, pool pumps, and more — each using current EIA electricity rates for all 50 states.",
  alternates: { canonical: "/cost-to-run" },
};

export default function CostToRunIndex() {
  const rows = APPLIANCES.map((a) => ({
    ...a,
    monthly: costPerMonth(
      a.wattsTypical,
      a.defaultHoursPerDay,
      US_AVERAGE_CENTS_PER_KWH,
      a.dutyCycle
    ),
  })).sort((a, b) => b.monthly - a.monthly);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight sm:text-4xl">
        What things cost to run
      </h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">
        Every calculator on the site, ranked by what typical use adds to a monthly
        bill at the U.S. average rate ({US_AVERAGE_CENTS_PER_KWH}¢/kWh, {RATES_VINTAGE}).
        Each page has an interactive calculator and costs for all 50 states.
      </p>
      <div className="mt-8 overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              <th scope="col">Appliance</th>
              <th scope="col">Typical usage</th>
              <th scope="col" className="num">Cost / month</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.slug}>
                <td>
                  <Link
                    href={`/cost-to-run/${a.slug}`}
                    className="font-semibold text-amber-deep underline hover:text-ink"
                  >
                    {a.name}
                  </Link>
                </td>
                <td className="text-ink-soft">{a.usageNote}</td>
                <td className="num font-semibold">{fmtUsd(a.monthly)}</td>
              </tr>
            ))}
            <tr>
              <td>
                <Link
                  href="/ev-charging-cost"
                  className="font-semibold text-amber-deep underline hover:text-ink"
                >
                  Electric Vehicle Charging
                </Link>
              </td>
              <td className="text-ink-soft">~1,100 miles/month, charged at home</td>
              <td className="num font-semibold">~$66</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
