"use client";

import Link from "next/link";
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

const phases = [
  {
    n: "01",
    title: "\u00c9couter",
    text: "Nous analysons vos activit\u00e9s et observons comment votre entreprise travaille r\u00e9ellement, pas comment elle est cens\u00e9e travailler.",
    out: "Compte rendu d\u2019analyse",
  },
  {
    n: "02",
    title: "Cartographier",
    text: "Nous mettons vos process \u00e0 plat : qui fait quoi, avec quels outils, et o\u00f9 le temps se perd.",
    out: "Cartographie de vos process",
  },
  {
    n: "03",
    title: "Concevoir",
    text: "Nous d\u00e9finissons ce qui doit \u00eatre digitalis\u00e9, dans quel ordre et avec quels outils. Vous validez avant toute mise en \u0153uvre.",
    out: "Plan de digitalisation valid\u00e9",
  },
  {
    n: "04",
    title: "D\u00e9ployer",
    text: "Nous mettons en place les outils par \u00e9tapes, pour que votre activit\u00e9 continue de tourner pendant la transition.",
    out: "Outils en service",
  },
  {
    n: "05",
    title: "Accompagner",
    text: "Nous formons vos \u00e9quipes, ajustons ce qui doit l\u2019\u00eatre et restons \u00e0 vos c\u00f4t\u00e9s apr\u00e8s la mise en route.",
    out: "\u00c9quipes autonomes",
  },
];

const pledges = [
  { label: "Validation", text: "Chaque \u00e9tape est valid\u00e9e par vous avant la suivante." },
  { label: "Progressif", text: "On avance par \u00e9tapes, sans arr\u00eater votre activit\u00e9." },
  { label: "Confidentialit\u00e9", text: "Ce que vous nous confiez reste confidentiel." },
  { label: "Sur place ou \u00e0 distance", text: "Selon votre disponibilit\u00e9 et votre pr\u00e9f\u00e9rence." },
];

export function DigiContrast() {
  return (
    <section data-theme="light" className="bg-paper px-6 pt-20 pb-48 text-ink md:px-12 md:pt-28 md:pb-72">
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

        <div className="mt-14 md:mt-20">
          <div className="hidden grid-cols-12 gap-10 px-2 pb-4 font-mono text-[0.65rem] tracking-[0.2em] uppercase md:grid md:px-8">
            <p className="col-span-6 text-ink/45">Aujourd&rsquo;hui</p>
            <p className="col-span-6 text-[#4264a0]">Avec Novus</p>
          </div>
          <ul className="border-t border-ink/15">
            {rows.map((r, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <li className="group relative border-b border-ink/15 transition-colors duration-500 hover:bg-ink hover:text-paper motion-reduce:transition-none">
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent-soft transition-transform duration-700 ease-out group-hover:scale-x-100 motion-reduce:transition-none" />
                  <div className="grid gap-4 px-2 py-8 md:grid-cols-12 md:gap-10 md:px-8 md:py-10">
                    <p className="text-sm leading-relaxed text-ink/45 line-through decoration-ink/25 transition-colors duration-500 group-hover:text-paper/40 group-hover:decoration-paper/25 md:col-span-6 md:text-base">{r.old}</p>
                    <p className="font-display text-lg leading-snug font-semibold tracking-tight md:col-span-6 md:text-xl">
                      <span aria-hidden="true" className="mr-3 inline-block text-[#4264a0] transition-colors duration-500 group-hover:text-accent-soft">&rarr;</span>
                      {r.now}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function DigiMethod() {
  return (
    <section data-theme="dark" className="bg-ink px-6 pt-20 pb-48 text-paper md:px-12 md:pt-28 md:pb-72">
      <div className="mx-auto grid max-w-[1400px] gap-14 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <Reveal>
              <p className="font-mono text-[0.7rem] tracking-[0.25em] text-accent-soft uppercase">{"Notre m\u00e9thode"}</p>
              <h2 className="font-display mt-6 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] font-semibold tracking-tight text-balance">
                {"Une m\u00e9thode stricte, en 5 phases."}
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/65 md:text-base">
                {"Nous ne commen\u00e7ons jamais par l\u2019outil. Nous commen\u00e7ons par comprendre votre entreprise, puis nous digitalisons ce qui compte, dans le bon ordre."}
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-block rounded-full bg-paper px-7 py-3.5 text-sm font-medium text-ink transition-opacity duration-300 hover:opacity-85"
              >
                {"Planifier un rendez-vous \u2192"}
              </Link>
            </Reveal>
          </div>
        </div>

        <div className="md:col-span-8">
          <ol className="border-t border-paper/15">
            {phases.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.05}>
                <li className="group border-b border-paper/15 py-9 md:py-12">
                  <div className="grid gap-5 md:grid-cols-12 md:gap-10">
                    <span
                      aria-hidden="true"
                      className="font-display text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.9] font-semibold text-transparent transition-all duration-500 [-webkit-text-stroke:1px_rgba(142,163,204,0.5)] group-hover:[-webkit-text-stroke-color:#8ea3cc] md:col-span-3"
                    >
                      {p.n}
                    </span>
                    <div className="md:col-span-9 md:pt-2">
                      <h3 className="font-display text-2xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-1.5 motion-reduce:transition-none md:text-3xl">{p.title}</h3>
                      <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper/70 md:text-base">{p.text}</p>
                      <p className="mt-6 inline-flex items-center gap-3 border-t border-paper/10 pt-4 font-mono text-[0.65rem] tracking-[0.15em] uppercase">
                        <span className="text-paper/45">Livrable</span>
                        <span className="text-accent-soft">{p.out}</span>
                      </p>
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 md:mt-20">
            {pledges.map((g, i) => (
              <Reveal key={g.label} delay={i * 0.06}>
                <div className="border-t border-paper/15 pt-5">
                  <p className="font-mono text-[0.7rem] tracking-[0.25em] text-paper/50 uppercase">{g.label}</p>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-paper/75 md:text-base">{g.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}