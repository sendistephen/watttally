import type { Metadata } from "next";
import Link from "next/link";
import { STATE_RATES, US_AVERAGE_CENTS_PER_KWH, cheapestStates, priciestStates } from "@/lib/rates";
import { RATES_VINTAGE, RATES_SOURCE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Electricity Rates by State (${RATES_VINTAGE})`,
  description:
    "Current average residential electricity rates for all 50 states and DC, from EIA Electric Power Monthly — ranked cheapest to most expensive, with what it means for your bill.",
  alternates: { canonical: "/electricity-rates" },
};

export default function RatesPage() {
  const ranked = [...STATE_RATES].sort((a, b) => a.centsPerKwh - b.centsPerKwh);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-soft">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span aria-hidden> / </span>
        <span className="text-ink">Electricity Rates by State</span>
      </nav>

      <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight sm:text-4xl">
        Electricity Rates by State
      </h1>

      <div className="prose-energy mt-4">
        <p>
          The table below is the spine of every calculator on this site: the average
          residential price of electricity in each state, as published by the U.S.
          Energy Information Administration ({RATES_VINTAGE} data). The national
          average is {US_AVERAGE_CENTS_PER_KWH}¢ per kilowatt-hour, but the spread is
          wide — {cheapestStates[0].name} residents pay about{" "}
          {cheapestStates[0].centsPerKwh.toFixed(1)}¢ while {priciestStates[0].name}{" "}
          residents pay {priciestStates[0].centsPerKwh.toFixed(1)}¢, nearly four times
          as much.
        </p>
        <p>
          Two caveats worth knowing. These are <em>average</em> rates: your utility&apos;s
          tariff, time-of-use pricing, and tiered plans mean your marginal rate — what
          the next kilowatt-hour actually costs you — can be meaningfully higher or
          lower. And averages include fixed charges spread across usage, so low-usage
          households often see a higher effective per-kWh cost than the table implies.
          For estimating what an appliance adds to your bill, the state average is the
          right starting point; your bill&apos;s rate detail is the precise answer.
        </p>
      </div>

      <div className="mt-8 overflow-x-auto">
        <table className="data-table max-w-2xl">
          <caption className="pb-2 text-left text-sm text-ink-soft">
            Average residential rate, ranked cheapest first. Source: EIA, {RATES_VINTAGE}.
          </caption>
          <thead>
            <tr>
              <th scope="col" className="num">#</th>
              <th scope="col">State</th>
              <th scope="col" className="num">¢ / kWh</th>
              <th scope="col" className="num">vs. U.S. average</th>
            </tr>
          </thead>
          <tbody>
            {ranked.map((s, i) => {
              const diff = (s.centsPerKwh / US_AVERAGE_CENTS_PER_KWH - 1) * 100;
              return (
                <tr key={s.code}>
                  <td className="num text-ink-soft">{i + 1}</td>
                  <td className="font-medium">{s.name}</td>
                  <td className="num font-semibold">{s.centsPerKwh.toFixed(2)}</td>
                  <td className={`num ${diff > 0 ? "text-amber-deep" : "text-ink-soft"}`}>
                    {diff > 0 ? "+" : ""}
                    {diff.toFixed(0)}%
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <aside className="prose-energy mt-10 max-w-3xl border-t-2 border-ink pt-6">
        <p className="text-sm text-ink-soft">
          Source:{" "}
          <a href={RATES_SOURCE_URL} className="underline hover:text-ink" rel="noopener">
            EIA Electric Power Monthly, Table 5.6.A
          </a>
          , residential sector. See what these rates mean in practice:{" "}
          <Link href="/cost-to-run/space-heater" className="text-amber-deep underline hover:text-ink">
            space heater costs
          </Link>
          ,{" "}
          <Link href="/cost-to-run/central-air-conditioning" className="text-amber-deep underline hover:text-ink">
            central AC costs
          </Link>
          , or{" "}
          <Link href="/ev-charging-cost" className="text-amber-deep underline hover:text-ink">
            EV charging costs
          </Link>{" "}
          in your state.
        </p>
      </aside>
    </div>
  );
}
