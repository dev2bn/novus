"use client";

import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";

const principles = [
  {
    title: "Comprendre avant de construire",
    text: "Nous commen\u00e7ons par votre activit\u00e9 et vos process, jamais par l\u2019outil. Une solution mal cadr\u00e9e co\u00fbte toujours plus cher qu\u2019une semaine d\u2019analyse.",
  },
  {
    title: "Valider avant d\u2019avancer",
    text: "Chaque \u00e9tape cl\u00e9 est valid\u00e9e par vous avant la suivante. Rien ne d\u00e9marre sur une hypoth\u00e8se que vous n\u2019avez pas confirm\u00e9e.",
  },
  {
    title: "Livrer par \u00e9tapes",
    text: "Vous testez une premi\u00e8re version, nous l\u2019ajustons. On corrige t\u00f4t, quand c\u2019est simple, plut\u00f4t que tard, quand c\u2019est cher.",
  },
  {
    title: "Dire les choses clairement",
    text: "P\u00e9rim\u00e8tre, co\u00fbt et d\u00e9lais sont fix\u00e9s avant de commencer. Si quelque chose change en cours de route, vous le savez imm\u00e9diatement.",
  },
];

const phases = [
  {
    n: "01",
    title: "Cadrage",
    text: "Un premier \u00e9change, sur place ou \u00e0 distance, pour comprendre votre situation, vos objectifs et ce que vous attendez du projet.",
    out: "Note de cadrage",
    you: false,
  },
  {
    n: "02",
    title: "Analyse",
    text: "Nous \u00e9tudions en profondeur vos process, vos \u00e9quipes et les outils que vous utilisez d\u00e9j\u00e0. C\u2019est sur cette base que tout le reste se construit.",
    out: "Cartographie des process et des outils",
    you: false,
  },
  {
    n: "03",
    title: "Validation de la compr\u00e9hension",
    text: "Nous reformulons ce que nous avons compris. Vous confirmez ou vous corrigez, avant que le moindre travail de conception ne commence.",
    out: "Compr\u00e9hension valid\u00e9e",
    you: true,
  },
  {
    n: "04",
    title: "Planification",
    text: "Nous d\u00e9finissons le p\u00e9rim\u00e8tre, le co\u00fbt et le calendrier, et nous identifions d\u00e8s maintenant ce qui pourrait ralentir le projet.",
    out: "Devis et calendrier",
    you: true,
  },
  {
    n: "05",
    title: "R\u00e9alisation",
    text: "Nos \u00e9quipes construisent la solution \u00e0 partir de vos process, dans les d\u00e9lais fix\u00e9s au pr\u00e9alable.",
    out: "Premi\u00e8re version",
    you: false,
  },
  {
    n: "06",
    title: "Test et ajustements",
    text: "Vous testez la premi\u00e8re version dans votre contexte r\u00e9el. Nous ajustons autant que n\u00e9cessaire, jusqu\u2019\u00e0 votre validation.",
    out: "Version valid\u00e9e",
    you: true,
  },
  {
    n: "07",
    title: "Mise en service",
    text: "Installation, prise en main et accompagnement de vos \u00e9quipes, pour que la solution soit r\u00e9ellement utilis\u00e9e au quotidien.",
    out: "\u00c9quipes autonomes",
    you: false,
  },
];

const steering = [
  { label: "P\u00e9rim\u00e8tre", text: "Ce qui est inclus est \u00e9crit noir sur blanc. Toute demande en plus est discut\u00e9e avant d\u2019\u00eatre ajout\u00e9e." },
  { label: "D\u00e9lais", text: "Le calendrier est fix\u00e9 avec vous au d\u00e9part, puis suivi \u00e9tape par \u00e9tape." },
  { label: "Risques", text: "Nous rep\u00e9rons t\u00f4t ce qui peut bloquer : acc\u00e8s aux outils, disponibilit\u00e9 des \u00e9quipes, donn\u00e9es manquantes." },
  { label: "Confidentialit\u00e9", text: "Les informations que vous nous confiez sur votre activit\u00e9 et vos process restent confidentielles." },
];

const needs = [
  "Un r\u00e9f\u00e9rent c\u00f4t\u00e9 entreprise, qui peut valider les \u00e9tapes.",
  "Du temps pour les rendez-vous et les tests.",
  "L\u2019acc\u00e8s aux outils et aux informations n\u00e9cessaires.",
];

export function ApproachPrinciples() {
  return (
    <section data-theme="light" className="bg-paper px-6 pt-20 pb-48 text-ink md:px-12 md:pt-28 md:pb-72">
      <div className="mx-auto grid max-w-[1400px] gap-14 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-5">
          <p className="font-mono text-[0.7rem] tracking-[0.25em] text-ink/55 uppercase">{"Nos principes"}</p>
          <h2 className="font-display mt-6 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] font-semibold tracking-tight text-balance">
            {"Nous ne commen\u00e7ons jamais par l\u2019outil."}
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink/70 md:text-lg">
            {"Un bon projet num\u00e9rique se joue avant la premi\u00e8re ligne de code : dans la compr\u00e9hension de votre activit\u00e9, et dans la clart\u00e9 de ce que nous nous engageons \u00e0 livrer."}
          </p>
        </Reveal>

        <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 md:col-span-7">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.07}>
              <li className="group border-t border-ink/15 pt-6">
                <p className="font-mono text-[0.7rem] tracking-[0.25em] text-[#4264a0]">{String(i + 1).padStart(2, "0")}</p>
                <p className="font-display mt-4 text-xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-1.5 motion-reduce:transition-none md:text-2xl">{p.title}</p>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/65 md:text-base">{p.text}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ApproachCycle() {
  return (
    <section data-theme="dark" className="bg-ink px-6 pt-20 pb-48 text-paper md:px-12 md:pt-28 md:pb-72">
      <div className="mx-auto grid max-w-[1400px] gap-14 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <Reveal>
              <p className="font-mono text-[0.7rem] tracking-[0.25em] text-accent-soft uppercase">{"Notre m\u00e9thode"}</p>
              <h2 className="font-display mt-6 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] font-semibold tracking-tight text-balance">
                {"Le cycle d\u2019un projet."}
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/65 md:text-base">
                {"Sept phases, chacune avec un livrable pr\u00e9cis. Aux moments qui comptent, la d\u00e9cision vous revient."}
              </p>
              <p className="mt-8 inline-flex items-center gap-3 font-mono text-[0.65rem] tracking-[0.2em] text-accent-soft uppercase">
                <span className="rounded-full border border-accent-soft/50 px-3 py-1">{"Vous validez"}</span>
                <span className="text-paper/50">{"= votre accord requis"}</span>
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="border-t border-paper/15 md:col-span-8">
          {phases.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.04}>
              <li className="group border-b border-paper/15 py-9 md:py-11">
                <div className="grid gap-5 md:grid-cols-12 md:gap-10">
                  <span
                    aria-hidden="true"
                    className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] font-semibold text-transparent transition-all duration-500 [-webkit-text-stroke:1px_rgba(142,163,204,0.5)] group-hover:[-webkit-text-stroke-color:#8ea3cc] md:col-span-3"
                  >
                    {p.n}
                  </span>
                  <div className="md:col-span-9 md:pt-1">
                    <div className="flex flex-wrap items-center gap-4">
                      <h3 className="font-display text-2xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-1.5 motion-reduce:transition-none md:text-3xl">{p.title}</h3>
                      {p.you && (
                        <span className="rounded-full border border-accent-soft/50 px-3 py-1 font-mono text-[0.6rem] tracking-[0.2em] text-accent-soft uppercase">{"Vous validez"}</span>
                      )}
                    </div>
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
      </div>
    </section>
  );
}

export function ApproachSteering() {
  return (
    <section data-theme="light" className="bg-paper px-6 pt-20 pb-24 text-ink md:px-12 md:pt-28 md:pb-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-8 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-6">
            <p className="font-mono text-[0.7rem] tracking-[0.25em] text-ink/55 uppercase">{"Piloter ensemble"}</p>
            <h2 className="font-display mt-6 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] font-semibold tracking-tight text-balance">
              {"Un projet se r\u00e9ussit \u00e0 deux."}
            </h2>
          </Reveal>
          <Reveal className="md:col-span-5 md:col-start-8" delay={0.12}>
            <p className="text-base leading-relaxed text-ink/70 md:text-lg">
              {"Nous nous occupons du pilotage. Votre r\u00f4le est de nous donner l\u2019acc\u00e8s \u00e0 la r\u00e9alit\u00e9 de votre activit\u00e9 et de trancher aux moments cl\u00e9s."}
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 md:mt-20 md:grid-cols-4 md:gap-6">
          {steering.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07}>
              <li className="group relative h-full overflow-hidden rounded-2xl border border-ink/15 p-7 transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-paper motion-reduce:transition-none">
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent-soft transition-transform duration-700 ease-out group-hover:scale-x-100 motion-reduce:transition-none" />
                <p className="font-mono text-[0.65rem] tracking-[0.2em] text-[#4264a0] uppercase transition-colors duration-500 group-hover:text-accent-soft">{s.label}</p>
                <p className="mt-10 text-sm leading-relaxed text-ink/70 transition-colors duration-500 group-hover:text-paper/80 md:text-base">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-14 md:mt-20">
          <div data-theme="dark" className="relative overflow-hidden rounded-3xl bg-ink p-7 text-paper shadow-[0_50px_90px_-50px_rgba(0,0,0,0.6)] ring-1 ring-ink/10 md:p-14">
            <div aria-hidden="true" className="pointer-events-none absolute top-0 right-0 h-[480px] w-[680px] translate-x-1/4 -translate-y-1/3 rounded-full opacity-35 blur-[140px]" style={{ background: "radial-gradient(circle, #4264a0, transparent 70%)" }} />
            <div className="relative grid gap-10 md:grid-cols-12 md:gap-16">
              <div className="md:col-span-5">
                <p className="font-mono text-[0.7rem] tracking-[0.25em] text-accent-soft uppercase">{"Ce que nous attendons de vous"}</p>
                <h3 className="font-display mt-6 text-2xl font-semibold tracking-tight text-balance md:text-3xl">
                  {"Peu de choses, mais essentielles."}
                </h3>
              </div>
              <ul className="md:col-span-7">
                {needs.map((n, i) => (
                  <li key={i} className="flex gap-5 border-t border-paper/15 py-5 first:border-t-0 first:pt-0">
                    <span className="font-mono text-[0.7rem] tracking-[0.25em] text-accent-soft md:pt-1">{String(i + 1).padStart(2, "0")}</span>
                    <p className="text-sm leading-relaxed text-paper/80 md:text-base">{n}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative mt-12 flex flex-col gap-6 border-t border-paper/15 pt-8 md:flex-row md:items-center md:justify-between">
              <p className="font-display max-w-xl text-xl leading-snug font-semibold tracking-tight md:text-2xl">
                {"Rendez-vous sur place ou \u00e0 distance, selon votre disponibilit\u00e9 et votre pr\u00e9f\u00e9rence."}
              </p>
              <Link href="/contact" className="inline-block self-start rounded-full bg-paper px-7 py-3.5 text-sm font-medium text-ink transition-opacity duration-300 hover:opacity-85">
                {"Planifier un rendez-vous \u2192"}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}