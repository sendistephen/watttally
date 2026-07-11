import type { Metadata } from "next";
import Link from "next/link";
import { EvCalculator } from "@/components/EvCalculator";
import { STATE_RATES, US_AVERAGE_CENTS_PER_KWH } from "@/lib/rates";
import { CHARGING_EFFICIENCY, fmtUsd } from "@/lib/cost";
import { RATES_VINTAGE, RATES_SOURCE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `How Much Does It Cost to Charge an EV at Home? (${RATES_VINTAGE} Rates)`,
  description:
    "What charging an electric car at home really costs — per full charge, per 100 miles, and per month in every state, using current EIA residential electricity rates.",
  alternates: { canonical: "/ev-charging-cost" },
};

const REF_BATTERY_KWH = 75;
const REF_MILES_PER_KWH = 3.5;

const faqs = [
  {
    q: "How much does it cost to fully charge an electric car at home?",
    a: "For a common 75 kWh battery at the U.S. average residential rate (about 19¢/kWh), a full 0–100% home charge costs roughly $15–16 including charging losses. In cheap-power states it's under $11; in Hawaii it can exceed $38. Most owners charge from 20–30% rather than empty, so a typical session costs $10–12.",
  },
  {
    q: "Is charging an EV cheaper than buying gas?",
    a: "At home, almost always. At the national average rate, an efficient EV costs about $6 per 100 miles; a 30 mpg gas car at $3.00–3.50 per gallon costs $10–12 for the same distance. The advantage shrinks or disappears at DC fast chargers, which often charge 40–60¢/kWh — two to three times home rates.",
  },
  {
    q: "How much does an EV add to your monthly electric bill?",
    a: "A typical American driving pattern of about 1,100 miles per month in a mid-efficiency EV adds roughly 350 kWh — about $66 at the national average rate, ranging from ~$45 in low-rate states to ~$120+ in California at standard rates. Many utilities offer EV time-of-use plans that cut this substantially.",
  },
  {
    q: "Why is my charging cost higher than the battery size suggests?",
    a: "Charging isn't lossless: on a home Level 1 or Level 2 charger, roughly 10% of the electricity your meter records is lost as heat and charger overhead before it reaches the battery. Cold weather adds further overhead for battery conditioning. Our figures include the standard 10% loss.",
  },
];

export default function EvChargingPage() {
  const rows = [...STATE_RATES].sort((a, b) => a.name.localeCompare(b.name));
  const fullCharge = (cents: number) =>
    (REF_BATTERY_KWH / CHARGING_EFFICIENCY) * (cents / 100);
  const per1000 = (cents: number) =>
    (1000 / (REF_MILES_PER_KWH * CHARGING_EFFICIENCY)) * (cents / 100);
  const half = Math.ceil(rows.length / 2);
  const columns = [rows.slice(0, half), rows.slice(half)];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-soft">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span aria-hidden> / </span>
        <span className="text-ink">EV Charging Cost</span>
      </nav>

      <header className="mb-8 max-w-3xl">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
          How Much Does It Cost to Charge an EV at Home?
        </h1>
        <div className="mt-6 flex flex-wrap gap-x-10 gap-y-4 border-y-2 border-ink py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Full charge, 75 kWh battery
            </p>
            <p className="num text-3xl font-semibold">
              {fmtUsd(fullCharge(US_AVERAGE_CENTS_PER_KWH))}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Per 100 miles
            </p>
            <p className="num text-3xl font-semibold">
              {fmtUsd(per1000(US_AVERAGE_CENTS_PER_KWH) / 10)}
            </p>
          </div>
          <div className="max-w-[16rem] self-center text-xs leading-relaxed text-ink-soft">
            U.S. average rate ({US_AVERAGE_CENTS_PER_KWH}¢/kWh, {RATES_VINTAGE});
            {" "}{REF_MILES_PER_KWH} mi/kWh, 10% charging loss included.
          </div>
        </div>
      </header>

      <div className="prose-energy">
        <p>
          Charging an electric car at home is billed like everything else on your
          meter — so the answer depends on your battery, your car&apos;s efficiency,
          and above all your state&apos;s electricity rate, which ranges from about
          12¢ to 47¢ per kilowatt-hour. At the national average, filling a common
          75 kWh battery from empty costs about {fmtUsd(fullCharge(US_AVERAGE_CENTS_PER_KWH))},
          and every 100 miles of driving costs about {fmtUsd(per1000(US_AVERAGE_CENTS_PER_KWH) / 10)} in
          an efficient EV.
        </p>
        <p>
          Two details most estimates skip. First, charging losses: about 10% of what
          your meter records never reaches the battery, lost to heat and charger
          electronics — we include it, because your bill does. Second, the difference
          between home and public charging is enormous: DC fast chargers commonly bill
          40–60¢/kWh, turning a $12 home charge into a $35 session. Owners who charge
          overnight at home get EV economics; owners who rely on fast charging pay
          close to gas-car prices.
        </p>
        <p>
          Efficiency varies by vehicle more than most owners expect: an aerodynamic
          sedan can deliver 4+ miles per kilowatt-hour, while an electric pickup
          towing in winter can drop under 2. The calculator below lets you set
          battery size, efficiency, and mileage against your state&apos;s current
          average rate.
        </p>
      </div>

      <div className="mt-10">
        <EvCalculator />
      </div>

      <section className="prose-energy mt-12">
        <h2>Charging cost in every state</h2>
        <p className="mb-3 text-sm text-ink-soft">
          Reference vehicle: {REF_BATTERY_KWH} kWh battery, {REF_MILES_PER_KWH} mi/kWh,
          home charging with 10% loss. Rates: EIA, {RATES_VINTAGE}.
        </p>
        <div className="grid gap-x-10 sm:grid-cols-2">
          {columns.map((col, i) => (
            <div key={i} className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">State</th>
                    <th scope="col" className="num">Full charge</th>
                    <th scope="col" className="num">Per 1,000 mi</th>
                  </tr>
                </thead>
                <tbody>
                  {col.map((s) => (
                    <tr key={s.code}>
                      <td>{s.name}</td>
                      <td className="num">{fmtUsd(fullCharge(s.centsPerKwh))}</td>
                      <td className="num font-semibold">{fmtUsd(per1000(s.centsPerKwh))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </section>

      <section className="prose-energy mt-12">
        <h2>Frequently asked questions</h2>
        <dl className="mt-4 space-y-6">
          {faqs.map((f) => (
            <div key={f.q} className="border-l-4 border-amber pl-4">
              <dt className="font-semibold">{f.q}</dt>
              <dd className="mt-1 max-w-[65ch] leading-relaxed text-ink-soft">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <aside className="mt-14 border-t-2 border-ink pt-6 text-sm text-ink-soft">
        <p>
          Rates: U.S. Energy Information Administration,{" "}
          <a href={RATES_SOURCE_URL} className="underline hover:text-ink" rel="noopener">
            Electric Power Monthly, Table 5.6.A
          </a>{" "}
          ({RATES_VINTAGE}, residential sector). See{" "}
          <Link href="/methodology" className="underline hover:text-ink">methodology</Link>.
          {" "}Related:{" "}
          <Link href="/cost-to-run/central-air-conditioning" className="text-amber-deep underline hover:text-ink">
            Central AC
          </Link>
          {" · "}
          <Link href="/cost-to-run/hot-tub" className="text-amber-deep underline hover:text-ink">
            Hot Tub
          </Link>
          {" · "}
          <Link href="/electricity-rates" className="text-amber-deep underline hover:text-ink">
            Electricity Rates by State
          </Link>
        </p>
      </aside>
    </article>
  );
}
