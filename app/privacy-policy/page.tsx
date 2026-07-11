import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `${site.name}'s privacy policy: what data is collected, how cookies are used, and your choices.`,
  alternates: { canonical: "/privacy-policy" },
};

const LAST_UPDATED = "July 10, 2026";

export default function PrivacyPage() {
  return (
    <article className="prose-energy mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight">
        Privacy Policy
      </h1>
      <p className="text-sm text-ink-soft">Last updated: {LAST_UPDATED}</p>

      <h2>What this site is</h2>
      <p>
        {site.name} ({site.url}) provides free electricity-cost calculators and
        reference information. You can use every feature without creating an
        account or submitting personal information. Calculator inputs (wattages,
        hours, your state selection) are processed in your browser and are not
        transmitted to or stored on our servers.
      </p>

      <h2>Analytics</h2>
      <p>
        We use Google Analytics 4 to understand aggregate usage — which pages are
        visited, from which countries, on which device types. Google Analytics
        uses cookies and collects data such as your approximate location (city
        level), device information, and pages viewed. We use IP anonymization
        where available and do not use analytics data to identify individuals.
        You can opt out with the{" "}
        <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener" className="underline">
          Google Analytics opt-out browser add-on
        </a>
        .
      </p>

      <h2>Advertising</h2>
      <p>
        This site displays ads served by Google AdSense. Google and its partners
        use advertising cookies to serve ads based on your prior visits to this
        and other websites. You can opt out of personalized advertising at{" "}
        <a href="https://www.google.com/settings/ads" rel="noopener" className="underline">
          Google Ads Settings
        </a>
        , and learn how Google uses data from partner sites at{" "}
        <a href="https://policies.google.com/technologies/partner-sites" rel="noopener" className="underline">
          policies.google.com/technologies/partner-sites
        </a>
        . Visitors in the European Economic Area and the United Kingdom are shown
        a consent dialog before any advertising cookies are set, and can decline
        or withdraw consent at any time.
      </p>

      <h2>Cookies</h2>
      <p>
        Beyond the analytics and advertising cookies described above, this site
        sets no cookies of its own. We do not sell, rent, or share any personal
        information — we don&apos;t collect any to sell.
      </p>

      <h2>Email</h2>
      <p>
        If you email us, we keep the correspondence to answer you and to maintain
        a record of corrections. We don&apos;t add you to any mailing list.
      </p>

      <h2>Children</h2>
      <p>
        This site is not directed at children under 13 and does not knowingly
        collect personal information from them.
      </p>

      <h2>Changes &amp; contact</h2>
      <p>
        Material changes to this policy will be reflected on this page with an
        updated date. Questions:{" "}
        <a href={`mailto:${site.contactEmail}`} className="underline">
          {site.contactEmail}
        </a>
        .
      </p>
    </article>
  );
}
