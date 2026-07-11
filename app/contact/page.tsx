import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `How to reach ${site.name} with questions, corrections, or feedback.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <article className="prose-energy mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight">
        Contact
      </h1>
      <p>
        Found a number that looks wrong? Have an appliance you want a calculator
        for? Email us — corrections get priority and usually ship within days.
      </p>
      <p className="num text-lg font-semibold">
        <a href={`mailto:${site.contactEmail}`} className="underline">
          {site.contactEmail}
        </a>
      </p>
      <p className="text-sm text-ink-soft">
        We read everything. We can&apos;t provide individual energy advice or
        estimates for commercial installations — for those, talk to your utility
        or a licensed electrician.
      </p>
    </article>
  );
}
