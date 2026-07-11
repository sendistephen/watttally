import Link from "next/link";
import { site, RATES_VINTAGE } from "@/lib/site";
import { APPLIANCES } from "@/lib/appliances";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t-2 border-ink bg-card">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="font-[family-name:var(--font-display)] text-lg font-bold">
            {site.name}
          </p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-soft">
            Independent running-cost calculators built on U.S. Energy
            Information Administration data ({RATES_VINTAGE}).
          </p>
        </div>
        <nav aria-label="Calculators" className="text-sm">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-soft">
            Calculators
          </p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5">
            {APPLIANCES.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/cost-to-run/${a.slug}`}
                  className="text-ink-soft hover:text-ink"
                >
                  {a.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/ev-charging-cost" className="text-ink-soft hover:text-ink">
                EV Charging
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Site" className="text-sm">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-soft">
            Site
          </p>
          <ul className="space-y-1.5">
            <li><Link href="/about" className="text-ink-soft hover:text-ink">About</Link></li>
            <li><Link href="/methodology" className="text-ink-soft hover:text-ink">Methodology &amp; Sources</Link></li>
            <li><Link href="/contact" className="text-ink-soft hover:text-ink">Contact</Link></li>
            <li><Link href="/privacy-policy" className="text-ink-soft hover:text-ink">Privacy Policy</Link></li>
            <li><Link href="/terms" className="text-ink-soft hover:text-ink">Terms of Use</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-rule">
        <p className="mx-auto max-w-5xl px-4 py-4 text-xs text-ink-soft sm:px-6">
          © {new Date().getFullYear()} {site.name}. Estimates are for
          informational purposes only — your utility bill is the final word.
        </p>
      </div>
    </footer>
  );
}
