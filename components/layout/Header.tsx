"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { nav } from "@/lib/content/site";
import { services } from "@/lib/content/services";

type Theme = "light" | "dark";

// Lit le theme de la section qui se trouve sous l'en-tete.
function detectTheme(): Theme {
  const probe = 40;
  const zones = document.querySelectorAll<HTMLElement>("[data-theme]");
  for (const el of zones) {
    const r = el.getBoundingClientRect();
    if (r.top <= probe && r.bottom > probe) {
      return el.dataset.theme === "light" ? "light" : "dark";
    }
  }
  return "dark";
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<Theme>("dark");
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [acc, setAcc] = useState(false);
  const [prevPath, setPrevPath] = useState(pathname);
  const timer = useRef<number | undefined>(undefined);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
    setMenu(false);
    setAcc(false);
  }

  const openMenu = () => {
    window.clearTimeout(timer.current);
    setMenu(true);
  };
  const closeMenu = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMenu(false), 180);
  };

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 24);
      setTheme(detectTheme());
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  const light = theme === "light" && !open;
  const text = light ? "text-ink" : "text-paper";
  const linkIdle = light ? "text-ink/60 hover:text-ink" : "text-paper/65 hover:text-white";
  const linkActive = light ? "text-ink" : "text-white";
  const surface = open
    ? "bg-ink"
    : scrolled || menu
      ? light
        ? "bg-paper/85 backdrop-blur-md"
        : "bg-ink/80 backdrop-blur-md"
      : light ? "bg-paper/50 backdrop-blur-md" : "bg-ink/30 backdrop-blur-md";
  const border =
    (scrolled || menu) && !open
      ? light
        ? "border-b border-ink/10"
        : "border-b border-paper/10"
      : "border-b border-transparent";
  const cta = light ? "border-ink/25" : "border-paper/30";
  const panel = light ? "bg-paper/95 text-ink" : "bg-ink/95 text-paper";
  const panelMuted = light ? "text-ink/60" : "text-paper/60";
  const panelRule = light ? "bg-ink/15" : "bg-paper/15";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${text} ${surface} ${border}`}>
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 md:px-12">
        <Link href="/" onClick={() => setOpen(false)} className="font-display text-lg font-semibold tracking-[0.3em]">
          NOVUS
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-10 lg:flex">
          {nav.map((item) => {
            const isSolutions = item.href === "/solutions";
            const active = isSolutions ? pathname.startsWith("/solutions") : pathname === item.href;
            const link = (
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`text-sm transition-colors duration-300 ${active ? linkActive : linkIdle}`}
              >
                {item.label}
              </Link>
            );
            if (!isSolutions) return <span key={item.href}>{link}</span>;
            return (
              <div
                key={item.href}
                className="flex items-center gap-1.5"
                onMouseEnter={openMenu}
                onMouseLeave={closeMenu}
                onFocus={openMenu}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null) && !(e.relatedTarget as HTMLElement | null)?.closest?.("#solutions-menu")) closeMenu();
                }}
              >
                {link}
                <ChevronDown
                  aria-hidden="true"
                  size={14}
                  className={`transition-transform duration-300 ${menu ? "rotate-180" : ""} ${active ? linkActive : linkIdle}`}
                />
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className={`hidden rounded-full border px-5 py-2.5 text-sm transition-colors duration-300 hover:border-white hover:bg-transparent hover:text-white lg:inline-block ${cta}`}
          >
            Parlons de votre projet
          </Link>
          <button
            type="button"
            className="lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div
        id="solutions-menu"
        aria-hidden={!menu}
        onMouseEnter={openMenu}
        onMouseLeave={closeMenu}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) closeMenu();
        }}
        className={`absolute inset-x-0 top-full hidden backdrop-blur-md transition-[opacity,transform,visibility] duration-300 ease-out motion-reduce:transition-none lg:block ${panel} ${
          light ? "border-b border-ink/10" : "border-b border-paper/10"
        } ${menu ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-3 gap-10 px-12 py-10">
          {services.map((s) => (
            <Link key={s.href} href={s.href} onClick={() => setMenu(false)} className="group relative block pt-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current">
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-px ${panelRule}`} />
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent-soft transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none" />
              <span className="font-mono text-xs tracking-[0.25em] text-accent-soft">{s.n}</span>
              <span className="font-display mt-4 block text-xl leading-snug font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-1.5 motion-reduce:transition-none">{s.name}</span>
              <span className={`mt-3 block max-w-xs text-sm leading-relaxed ${panelMuted}`}>{s.short}</span>
            </Link>
          ))}
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-5rem)] overflow-y-auto bg-ink px-6 pb-10 text-paper lg:hidden">
          <nav aria-label="Navigation mobile" className="flex min-h-full flex-col justify-between gap-10 pt-8">
            <ul className="space-y-2">
              {nav.map((item) => {
                const isSolutions = item.href === "/solutions";
                const cls = `font-display block py-2 text-[clamp(1.75rem,7vw,2.5rem)] leading-tight font-semibold tracking-tight ${
                  pathname === item.href || (isSolutions && pathname.startsWith("/solutions")) ? "text-accent-soft" : "text-paper"
                }`;
                if (!isSolutions) {
                  return (
                    <li key={item.href}>
                      <Link href={item.href} onClick={() => setOpen(false)} className={cls}>
                        {item.label}
                      </Link>
                    </li>
                  );
                }
                return (
                  <li key={item.href}>
                    <div className="flex items-center justify-between gap-4">
                      <Link href={item.href} onClick={() => setOpen(false)} className={cls}>
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={acc}
                        aria-controls="mobile-services"
                        aria-label={acc ? "Masquer les services" : "Afficher les services"}
                        onClick={() => setAcc((v) => !v)}
                        className="flex size-10 items-center justify-center rounded-full border border-paper/25"
                      >
                        <ChevronDown size={18} className={`transition-transform duration-300 ${acc ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                    <div id="mobile-services" className={`grid transition-[grid-template-rows] duration-500 motion-reduce:transition-none ${acc ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <ul className="overflow-hidden" aria-hidden={!acc}>
                        {services.map((s) => (
                          <li key={s.href}>
                            <Link href={s.href} tabIndex={acc ? 0 : -1} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-t border-paper/10 py-4 text-lg text-paper/80">
                              <span className="font-mono text-xs text-accent-soft">{s.n}</span>
                              <span>{s.name}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ul>
            <Link href="/contact" onClick={() => setOpen(false)} className="rounded-full bg-white px-6 py-4 text-center text-sm font-medium text-ink">
              Parlons de votre projet
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}