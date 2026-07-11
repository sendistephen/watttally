import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CostCalculator } from "@/components/CostCalculator";
import { StateCostTable, WattageHoursTable } from "@/components/CostTables";
import { APPLIANCES, applianceBySlug } from "@/lib/appliances";
import {
  costPerHour,
  costPerMonth,
  fmtUsd,
} from "@/lib/cost";
import { US_AVERAGE_CENTS_PER_KWH, cheapestStates, priciestStates } from "@/lib/rates";
import { RATES_VINTAGE, RATES_SOURCE_URL, site } from "@/lib/site";

export function generateStaticParams() {
  return APPLIANCES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const appliance = applianceBySlug(slug);
  if (!appliance) return {};
  return {
    title: `How Much Does It Cost to Run ${titleCase(appliance.aName)}? (${RATES_VINTAGE} Rates)`,
    description: appliance.metaDescription,
    alternates: { canonical: `/cost-to-run/${appliance.slug}` },
  };
}

/** "a space heater" → "a Space Heater"; "central air conditioning" → "Central Air Conditioning" */
function titleCase(aName: string) {
  return aName
    .split(" ")
    .map((w, i) => (i === 0 && (w === "a" || w === "an") ? w : w[0].toUpperCase() + w.slice(1)))
    .join(" ");
}

export default async function AppliancePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const appliance = applianceBySlug(slug);
  if (!appliance) notFound();

  const typicalMonthly = costPerMonth(
    appliance.wattsTypical,
    appliance.defaultHoursPerDay,
    US_AVERAGE_CENTS_PER_KWH,
    appliance.dutyCycle
  );
  const typicalHourly = costPerHour(
    appliance.wattsTypical,
    US_AVERAGE_CENTS_PER_KWH,
    appliance.dutyCycle
  );
  const cheapest = cheapestStates[0];
  const priciest = priciestStates[0];
  const others = APPLIANCES.filter((a) => a.slug !== appliance.slug).slice(0, 4);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: appliance.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Cost to Run", item: `${site.url}/cost-to-run` },
      {
        "@type": "ListItem",
        position: 3,
        name: appliance.name,
        item: `${site.url}/cost-to-run/${appliance.slug}`,
      },
    ],
  };

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-soft">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span aria-hidden> / </span>
        <Link href="/cost-to-run" className="hover:text-ink">Cost to Run</Link>
        <span aria-hidden> / </span>
        <span className="text-ink">{appliance.name}</span>
      </nav>

      <header className="mb-8 max-w-3xl">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
          How Much Does It Cost to Run {titleCase(appliance.aName)}?
        </h1>
        <div className="mt-6 flex flex-wrap gap-x-10 gap-y-4 border-y-2 border-ink py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              Typical cost
            </p>
            <p className="num text-3xl font-semibold">
              {fmtUsd(typicalMonthly)}
              <span className="text-base font-normal text-ink-soft"> /month</span>
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
              While running
            </p>
            <p className="num text-3xl font-semibold">
              {fmtUsd(typicalHourly)}
              <span className="text-base font-normal text-ink-soft"> /hour</span>
            </p>
          </div>
          <div className="max-w-[16rem] self-center text-xs leading-relaxed text-ink-soft">
            U.S. average rate ({US_AVERAGE_CENTS_PER_KWH}¢/kWh, {RATES_VINTAGE});
            assumes {appliance.usageNote}.
          </div>
        </div>
      </header>

      <div className="prose-energy">
        {appliance.intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="mt-10">
        <CostCalculator
          heading={`${appliance.name} cost calculator`}
          defaultWatts={appliance.wattsTypical}
          defaultHoursPerDay={appliance.defaultHoursPerDay}
          dutyCycle={appliance.dutyCycle}
          dutyCycleNote={
            appliance.dutyCycle !== 1
              ? `Results assume the compressor/element draws power ${Math.round(appliance.dutyCycle * 100)}% of the time it's switched on — see the note below the tables.`
              : undefined
          }
        />
      </div>

      <section className="prose-energy mt-12">
        <h2>Cost by wattage and hours of use</h2>
        <WattageHoursTable appliance={appliance} />
        <p className="mt-4 text-sm text-ink-soft">{appliance.mathNote}</p>
      </section>

      <section className="prose-energy mt-12">
        <h2>What {appliance.aName} costs in every state</h2>
        <p>
          Electricity prices range from {cheapest.centsPerKwh.toFixed(1)}¢/kWh in{" "}
          {cheapest.name} to {priciest.centsPerKwh.toFixed(1)}¢/kWh in {priciest.name} —
          the same appliance and habits can cost over three times as much depending on
          where you live.
        </p>
        <StateCostTable appliance={appliance} />
      </section>

      <section className="prose-energy mt-12">
        <h2>How to spend less</h2>
        <ul>
          {appliance.tips.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </section>

      <section className="prose-energy mt-12">
        <h2>Frequently asked questions</h2>
        <dl className="mt-4 space-y-6">
          {appliance.faqs.map((f) => (
            <div key={f.q} className="border-l-4 border-amber pl-4">
              <dt className="font-semibold">{f.q}</dt>
              <dd className="mt-1 max-w-[65ch] leading-relaxed text-ink-soft">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <aside className="mt-14 border-t-2 border-ink pt-6">
        <p className="text-sm text-ink-soft">
          Rates: U.S. Energy Information Administration,{" "}
          <a href={RATES_SOURCE_URL} className="underline hover:text-ink" rel="noopener">
            Electric Power Monthly, Table 5.6.A
          </a>{" "}
          ({RATES_VINTAGE}, residential sector). Wattages are typical ranges for common
          U.S. models — see our <Link href="/methodology" className="underline hover:text-ink">methodology</Link>.
        </p>
        <p className="mt-4 text-sm font-semibold">More running-cost calculators:</p>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
          {others.map((a) => (
            <li key={a.slug}>
              <Link href={`/cost-to-run/${a.slug}`} className="text-amber-deep underline hover:text-ink">
                {a.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/ev-charging-cost" className="text-amber-deep underline hover:text-ink">
              EV Charging
            </Link>
          </li>
        </ul>
      </aside>
    </article>
  );
}
