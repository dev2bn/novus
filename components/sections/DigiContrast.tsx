"use client";

import { useEffect, useRef } from "react";
import { Reveal } from "@/components/animations/Reveal";

const rows = [
  {
    old: "Des informations dispers\u00e9es dans des classeurs, des mails et des fichiers.",
    now: "Une information unique, \u00e0 jour, accessible l\u00e0 o\u00f9 l\u2019on en a besoin.",
  },
  {
    old: "Les m\u00eames donn\u00e9es ressaisies \u00e0 la main, avec les erreurs que cela entra\u00eene.",
    now: "Des outils connect\u00e9s qui \u00e9changent entre eux, sans ressaisie.",
  },
  {
    old: "Un savoir-faire qui repose sur une ou deux personnes.",
    now: "Des process document\u00e9s, que toute l\u2019\u00e9quipe peut suivre et transmettre.",
  },
  {
    old: "Aucune vue claire sur l\u2019avancement des dossiers.",
    now: "Un suivi lisible de chaque dossier, du d\u00e9but \u00e0 la fin.",
  },
];

export function DigiContrast() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>("[data-row]");
    if (!("IntersectionObserver" in window)) {
      items.forEach((r) => (r.dataset.on = "true"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.on = "true";
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -20% 0px", threshold: 0.3 }
    );
    items.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <section ref={root} data-theme="light" className="bg-paper px-6 pt-20 pb-48 text-ink md:px-12 md:pt-28 md:pb-72">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-8 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-6">
            <p className="font-mono text-[0.7rem] tracking-[0.25em] text-ink/55 uppercase">{"Notre accompagnement"}</p>
            <h2 className="font-display mt-6 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] font-semibold tracking-tight text-balance">
              {"Quitter le vieux syst\u00e8me, sans repartir de z\u00e9ro."}
            </h2>
          </Reveal>
          <Reveal className="md:col-span-5 md:col-start-8" delay={0.12}>
            <p className="text-base leading-relaxed text-ink/70 md:text-lg">
              {"Le vieux syst\u00e8me fonctionne, jusqu\u2019au jour o\u00f9 il freine tout. Nous vous aidons \u00e0 passer au num\u00e9rique avec une m\u00e9thode claire, adapt\u00e9e \u00e0 votre fa\u00e7on de travailler."}
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-14 md:mt-20">
          <div className="relative overflow-hidden rounded-3xl ring-1 ring-ink/10 shadow-[0_50px_90px_-50px_rgba(0,0,0,0.5)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-40 md:block"
              style={{ background: "radial-gradient(60% 50% at 70% 20%, #4264a0, transparent 70%)" }}
            />

            <div className="relative z-10 hidden grid-cols-2 md:grid">
              <p className="bg-[#e6e1d6] px-12 py-5 font-mono text-[0.65rem] tracking-[0.25em] text-ink/50 uppercase">{"Aujourd\u2019hui"}</p>
              <p className="flex items-center gap-3 border-b border-white/10 bg-ink px-12 py-5 font-mono text-[0.65rem] tracking-[0.25em] text-accent-soft uppercase">
                <span className="size-1.5 rounded-full bg-accent-soft" />
                {"Avec Novus"}
              </p>
            </div>

            <ul className="relative z-10">
              {rows.map((r, i) => (
                <li key={i} data-row className="group relative grid md:grid-cols-2">
                  <div className="bg-[#ebe7de] px-7 py-8 transition-colors duration-700 md:px-12 md:py-14">
                    <p className="font-mono text-[0.65rem] tracking-[0.25em] text-ink/40 uppercase md:hidden">{"Aujourd\u2019hui"}</p>
                    <div className="mt-3 flex gap-5 md:mt-0">
                      <span className="font-mono text-[0.7rem] tracking-[0.2em] text-ink/35 md:pt-1">{String(i + 1).padStart(2, "0")}</span>
                      <p className="max-w-sm text-sm leading-relaxed text-ink/80 line-through decoration-transparent transition-all duration-700 group-data-[on=true]:text-ink/40 group-data-[on=true]:decoration-ink/40 motion-reduce:transition-none md:text-base">
                        {r.old}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-white/10 bg-ink px-7 py-8 md:border-t-0 md:px-12 md:py-14">
                    <p className="font-mono text-[0.65rem] tracking-[0.25em] text-accent-soft uppercase md:hidden">{"Avec Novus"}</p>
                    <div className="mt-3 flex gap-5 opacity-0 transition-[opacity,transform] delay-500 duration-1000 ease-out translate-x-6 group-data-[on=true]:translate-x-0 group-data-[on=true]:opacity-100 motion-reduce:translate-x-0 motion-reduce:opacity-100 motion-reduce:transition-none md:mt-0">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-accent-soft/60 text-accent-soft">
                        <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="m5 12.5 4.5 4.5L19 7.5" />
                        </svg>
                      </span>
                      <p className="font-display max-w-sm text-lg leading-snug font-semibold tracking-tight text-paper md:text-xl">{r.now}</p>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 left-1/2 z-20 hidden size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ink/15 bg-paper text-ink/40 shadow-lg transition-all duration-700 group-data-[on=true]:scale-110 group-data-[on=true]:border-accent-soft group-data-[on=true]:bg-[#4264a0] group-data-[on=true]:text-white md:flex"
                  >
                    &rarr;
                  </span>

                  {i < rows.length - 1 && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 z-10 h-px bg-ink/10 md:bg-gradient-to-r md:from-ink/10 md:to-white/10" />}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}