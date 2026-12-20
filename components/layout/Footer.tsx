import Link from "next/link";
import { CopyrightYear } from "@/components/layout/CopyrightYear";
import { legal, nav, products, site } from "@/lib/content/site";

export function Footer() {
  return (
    <footer
      data-theme="dark"
      className="bg-ink px-6 pt-20 pb-10 text-paper md:px-12"
    >
      <div className="mx-auto grid max-w-[1400px] gap-16 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <p className="font-display text-lg font-semibold tracking-[0.3em]">NOVUS</p>
          <p className="mt-6 text-sm leading-relaxed text-steel">{site.description}</p>
        </div>

        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-steel uppercase">Navigation</p>
          <ul className="mt-6 space-y-3 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-paper/80 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-steel uppercase">Solutions</p>
          <ul className="mt-6 space-y-3 text-sm">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href="/solutions" className="text-paper/80 transition-colors hover:text-white">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-steel uppercase">Contact</p>
          <ul className="mt-6 space-y-3 text-sm">
            {site.contactEmail && (
              <li>
                <a href={`mailto:${site.contactEmail}`} className="text-paper/80 transition-colors hover:text-white">
                  {site.contactEmail}
                </a>
              </li>
            )}
            {site.socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper/80 transition-colors hover:text-white"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-20 flex max-w-[1400px] flex-col gap-4 border-t border-paper/10 pt-8 text-xs text-steel md:flex-row md:justify-between">
        <p>© <CopyrightYear /> Novus. Tous droits réservés.</p>
        <ul className="flex gap-6">
          {legal.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="transition-colors hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}