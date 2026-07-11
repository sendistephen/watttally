import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `What ${site.name} is, why it exists, and how it's built.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <article className="prose-energy mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight">
        About {site.name}
      </h1>
      <p>
        {site.name} answers one question, properly: <em>what does it cost to run
        the thing?</em> The internet is full of answers that quote a single
        national-average electricity rate — a number nobody actually pays.
        Residential rates in the U.S. differ by a factor of almost four between
        states, which means most running-cost articles are off by more than the
        appliance matters.
      </p>
      <p>
        So we built the version we wanted: interactive calculators and cost tables
        computed from the current average residential rate in each state, as
        published by the U.S. Energy Information Administration, with every
        assumption — wattage, hours, duty cycle, data vintage — stated next to the
        number it produces. If a figure on this site can&apos;t show its work, it
        doesn&apos;t ship. The full detail is on the{" "}
        <Link href="/methodology" className="underline">methodology page</Link>.
      </p>
      <p>
        {site.name} is independently run and isn&apos;t affiliated with any utility,
        appliance manufacturer, or energy retailer. It exists to be the page you
        check before the space heater becomes a February surprise. Questions or
        corrections are welcome via the{" "}
        <Link href="/contact" className="underline">contact page</Link>.
      </p>
    </article>
  );
}
