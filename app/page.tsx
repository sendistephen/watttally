import Link from "next/link";
import { CostCalculator } from "@/components/CostCalculator";
import { APPLIANCES } from "@/lib/appliances";
import { costPerMonth, fmtUsd } from "@/lib/cost";
import {
  US_AVERAGE_CENTS_PER_KWH,
  cheapestStates,
  priciestStates,
} from "@/lib/rates";
import { RATES_VINTAGE, site } from "@/lib/site";

export default function Home() {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    description: site.description,
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      <section className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-amber-deep">
          Built on EIA data · {RATES_VINTAGE}
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">
          What does it actually cost
          <br />
          to run the thing?
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
          Space heaters, air conditioners, hot tubs, EVs — every calculator here
          uses the current average residential electricity rate for your state,
          not a stale national guess. Electricity costs{" "}
          <span className="num font-semibold text-ink">
            {cheapestStates[0].centsPerKwh.toFixed(0)}¢
          </span>{" "}
          per kWh in {cheapestStates[0].name} and{" "}
          <span className="num font-semibold text-ink">
            {priciestStates[0].centsPerKwh.toFixed(0)}¢
          </span>{" "}
          in {priciestStates[0].name} — where you live is most of the answer.
        </p>
      </section>

      <div className="mt-10">
        <CostCalculator heading="Quick cost check — any appliance" />
      </div>

      <section className="mt-16">
        <div className="flex items-baseline justify-between border-b-2 border-ink pb-2">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold">
            The big-ticket calculators
          </h2>
          <Link href="/cost-to-run" className="text-sm font-medium text-amber-deep underline hover:text-ink">
            All calculators →
          </Link>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {APPLIANCES.map((a) => (
            <li key={a.slug}>
              <Link
                href={`/cost-to-run/${a.slug}`}
                className="group block border-2 border-ink bg-card p-4 transition-transform hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_var(--color-amber)]"
              >
                <p className="font-[family-name:var(--font-display)] font-bold group-hover:text-amber-deep">
                  {a.name}
                </p>
                <p className="num mt-2 text-2xl font-semibold">
                  {fmtUsd(
                    costPerMonth(
                      a.wattsTypical,
                      a.defaultHoursPerDay,
                      US_AVERAGE_CENTS_PER_KWH,
                      a.dutyCycle
                    )
                  )}
                  <span className="font-[family-name:var(--font-body)] text-sm font-normal text-ink-soft">
                    {" "}/mo typical
                  </span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-soft">{a.usageNote}</p>
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/ev-charging-cost"
              className="group block border-2 border-ink bg-ink p-4 text-paper transition-transform hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_var(--color-amber)]"
            >
              <p className="font-[family-name:var(--font-display)] font-bold group-hover:text-amber">
                EV Home Charging
              </p>
              <p className="num mt-2 text-2xl font-semibold">
                ~$66
                <span className="font-[family-name:var(--font-body)] text-sm font-normal opacity-70">
                  {" "}/mo typical
                </span>
              </p>
              <p className="mt-1 text-xs leading-relaxed opacity-70">
                ~1,100 miles/month charged at home
              </p>
            </Link>
          </li>
        </ul>
      </section>

      <section className="prose-energy mt-16 max-w-3xl">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold">
          Why the same appliance costs 3× more next door
        </h2>
        <p>
          Every running-cost estimate you&apos;ve seen quotes &ldquo;the average
          electricity rate&rdquo; — but nobody pays the average. Residential rates
          in the U.S. currently span {cheapestStates[0].centsPerKwh.toFixed(1)}¢/kWh
          ({cheapestStates[0].name}) to {priciestStates[0].centsPerKwh.toFixed(1)}¢/kWh
          ({priciestStates[0].name}), which means a space heater habit that costs
          $35 a month in Boise costs over $95 in San Diego. Every table on this
          site is computed from the{" "}
          <Link href="/electricity-rates" className="text-amber-deep underline hover:text-ink">
            current EIA rate for each state
          </Link>
          , refreshed as the government publishes new data — see our{" "}
          <Link href="/methodology" className="text-amber-deep underline hover:text-ink">
            methodology
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
