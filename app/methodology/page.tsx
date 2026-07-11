import type { Metadata } from "next";
import Link from "next/link";
import { RATES_VINTAGE, RATES_SOURCE_URL } from "@/lib/site";
import { US_AVERAGE_CENTS_PER_KWH } from "@/lib/rates";

export const metadata: Metadata = {
  title: "Methodology & Sources",
  description:
    "How WattTally calculates running costs: EIA rate data, wattage assumptions, duty cycles, and the formula behind every number on the site.",
  alternates: { canonical: "/methodology" },
};

export default function MethodologyPage() {
  return (
    <article className="prose-energy mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight">
        Methodology &amp; Sources
      </h1>

      <h2>The formula</h2>
      <p>
        Every cost on this site comes from one calculation:{" "}
        <strong>
          kilowatt-hours = watts ÷ 1,000 × hours × duty cycle
        </strong>
        , then <strong>cost = kilowatt-hours × your state&apos;s rate</strong>. Monthly
        figures use 30.4 days (the true average month), yearly figures use 365 days.
        There are no other adjustments, and every table and calculator uses the same
        code path, so numbers agree everywhere they appear.
      </p>

      <h2>Electricity rates</h2>
      <p>
        Rates are the average residential price per kilowatt-hour by state, published
        by the U.S. Energy Information Administration in{" "}
        <a href={RATES_SOURCE_URL} className="underline" rel="noopener">
          Electric Power Monthly, Table 5.6.A
        </a>
        . The site currently uses <strong>{RATES_VINTAGE}</strong> data (U.S. average:{" "}
        {US_AVERAGE_CENTS_PER_KWH}¢/kWh). We refresh the table when EIA publishes new
        monthly data, and every page states the vintage it was computed with. State
        averages are the honest starting point, but they are averages: tiered and
        time-of-use tariffs mean your marginal rate may differ. Your utility bill is
        always the precise answer.
      </p>

      <h2>Wattage assumptions</h2>
      <p>
        Appliance power draws are typical ranges for common U.S. residential models,
        stated on each page alongside the numbers. Where an appliance cycles rather
        than drawing continuously — refrigerator compressors, air-conditioner
        compressors, thermostat-controlled heaters — we apply a stated duty cycle and
        say so under every table. When your appliance&apos;s nameplate or EnergyGuide
        label disagrees with our default, trust the label and type its number into the
        calculator; that&apos;s what it&apos;s for.
      </p>

      <h2>What we don&apos;t do</h2>
      <ul>
        <li>No affiliate relationships with utilities, manufacturers, or energy retailers.</li>
        <li>No sponsored rankings — appliances are ordered by arithmetic, not payment.</li>
        <li>
          No precision theater: estimates are rounded to the cent and labeled with
          their assumptions, because a running-cost figure without its assumptions is
          a guess in a suit.
        </li>
      </ul>

      <h2>Corrections</h2>
      <p>
        If you find a figure that looks wrong — a wattage out of line with real
        hardware, a stale rate, a broken calculation —{" "}
        <Link href="/contact" className="underline">
          tell us
        </Link>
        . Corrections ship fast and are noted on the affected page.
      </p>
    </article>
  );
}
