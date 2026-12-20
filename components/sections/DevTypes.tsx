"use client";

import { Reveal } from "@/components/animations/Reveal";

const types = [
  {
    n: "01",
    title: "Sites web",
    text: "Sites vitrines et boutiques en ligne, rapides et soign\u00e9s, qui donnent \u00e0 votre activit\u00e9 une vraie pr\u00e9sence en ligne.",
    tags: ["Vitrine", "E-commerce", "Responsive"],
  },
  {
    n: "02",
    title: "Applications web",
    text: "Outils m\u00e9tier, espaces clients et tableaux de bord accessibles depuis un navigateur, construits autour de vos process.",
    tags: ["Outils internes", "Tableaux de bord", "Espaces clients"],
  },
  {
    n: "03",
    title: "Applications mobiles",
    text: "Des applications pens\u00e9es pour le t\u00e9l\u00e9phone, pour garder vos services et vos \u00e9quipes \u00e0 port\u00e9e de main.",
    tags: ["iOS", "Android", "Mobile first"],
  },
  {
    n: "04",
    title: "Plateformes SaaS",
    text: "Des logiciels en ligne accessibles sur abonnement, con\u00e7us pour \u00eatre utilis\u00e9s par plusieurs entreprises ou utilisateurs.",
    tags: ["Abonnement", "Multi-utilisateurs", "\u00c9volutif"],
  },
];

export function DevTypes() {
  return (
    <section data-theme="dark" className="bg-ink px-6 pt-20 pb-48 text-paper md:px-12 md:pt-28 md:pb-72">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-8 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-6">
            <p className="font-mono text-[0.7rem] tracking-[0.25em] text-accent-soft uppercase">{"Types de d\u00e9veloppement"}</p>
            <h2 className="font-display mt-6 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] font-semibold tracking-tight text-balance">
              {"Ce que nous d\u00e9veloppons."}
            </h2>
          </Reveal>
          <Reveal className="md:col-span-5 md:col-start-8" delay={0.12}>
            <p className="text-base leading-relaxed text-paper/70 md:text-lg">
              {"Du site vitrine \u00e0 la plateforme sur abonnement, nous concevons des logiciels web et mobiles adapt\u00e9s \u00e0 votre activit\u00e9."}
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 border-t border-paper/15 md:mt-20">
          {types.map((t, i) => (
            <Reveal key={t.n} delay={i * 0.06}>
              <li className="group relative border-b border-paper/15 transition-colors duration-500 hover:bg-paper hover:text-ink motion-reduce:transition-none">
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#4264a0] transition-transform duration-700 ease-out group-hover:scale-x-100 motion-reduce:transition-none" />
                <div className="grid gap-5 px-2 py-9 md:grid-cols-12 md:items-center md:gap-10 md:px-8 md:py-12">
                  <p className="font-mono text-[0.7rem] tracking-[0.25em] text-accent-soft transition-colors duration-500 group-hover:text-[#4264a0] md:col-span-1">{t.n}</p>
                  <h3 className="font-display text-2xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-1.5 motion-reduce:transition-none md:col-span-4 md:text-3xl">{t.title}</h3>
                  <p className="max-w-md text-sm leading-relaxed text-paper/65 transition-colors duration-500 group-hover:text-ink/75 md:col-span-4 md:text-base">{t.text}</p>
                  <ul className="flex flex-wrap gap-2 md:col-span-3 md:justify-end">
                    {t.tags.map((tag) => (
                      <li key={tag} className="rounded-full border border-paper/25 px-3 py-1 font-mono text-[0.6rem] tracking-[0.15em] text-paper/60 uppercase transition-colors duration-500 group-hover:border-ink/30 group-hover:text-ink/80">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}