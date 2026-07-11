import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of use for ${site.name}.`,
  alternates: { canonical: "/terms" },
};

const LAST_UPDATED = "July 10, 2026";

export default function TermsPage() {
  return (
    <article className="prose-energy mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight">
        Terms of Use
      </h1>
      <p className="text-sm text-ink-soft">Last updated: {LAST_UPDATED}</p>

      <h2>Estimates, not advice</h2>
      <p>
        Everything on {site.name} is an estimate built from published average
        electricity rates and typical appliance characteristics. Your equipment,
        tariff, and usage will differ. The numbers here are for general
        information — they are not financial advice, not an energy audit, and not
        a substitute for your utility bill or a licensed electrician. Decisions
        you make based on these estimates are your own.
      </p>

      <h2>Accuracy</h2>
      <p>
        We work to keep data current and calculations correct, and we state our
        sources and assumptions on every page. Still, the site is provided
        &ldquo;as is&rdquo; without warranties of any kind, and we accept no
        liability for losses arising from its use. If you find an error, please
        report it via the contact page.
      </p>

      <h2>Use of content</h2>
      <p>
        You may quote or reference our tables and figures with attribution and a
        link. You may not scrape, republish, or mirror substantial portions of
        the site, or present our content as your own.
      </p>

      <h2>Third-party links</h2>
      <p>
        Links to external sites (including government data sources) are provided
        for reference. We don&apos;t control and aren&apos;t responsible for their
        content or policies.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms; continued use of the site after changes are
        posted constitutes acceptance. Questions:{" "}
        <a href={`mailto:${site.contactEmail}`} className="underline">
          {site.contactEmail}
        </a>
        .
      </p>
    </article>
  );
}
