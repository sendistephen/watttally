import Link from "next/link";
import { site } from "@/lib/site";

const nav = [
  { href: "/cost-to-run", label: "Cost to Run" },
  { href: "/ev-charging-cost", label: "EV Charging" },
  { href: "/electricity-rates", label: "Rates by State" },
  { href: "/methodology", label: "Methodology" },
];

export function SiteHeader() {
  return (
    <header className="border-b-2 border-ink bg-paper">
      <div className="mx-auto flex max-w-5xl flex-wrap items-baseline gap-x-8 gap-y-2 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight"
        >
          Watt<span className="text-amber-deep">Tally</span>
          <span className="ml-2 inline-block h-3 w-3 bg-amber align-baseline" aria-hidden />
        </Link>
        <nav
          aria-label="Main"
          className="flex flex-wrap gap-x-6 gap-y-1 text-sm font-medium"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-ink-soft transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="ml-auto hidden text-xs text-ink-soft lg:block">
          {site.tagline}
        </p>
      </div>
    </header>
  );
}
