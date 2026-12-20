"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";

const points = [
  {
    n: "01",
    title: "Con\u00e7u \u00e0 partir de vos habitudes",
    text: "Nous partons de votre fa\u00e7on de travailler pour automatiser tout ce qui peut l\u2019\u00eatre, et rien que \u00e7a.",
  },
  {
    n: "02",
    title: "L\u2019agent pr\u00e9pare, vous validez",
    text: "Les actions importantes ne partent jamais sans votre accord.",
  },
];

export function AgentDefinition() {
  return (
    <section data-theme="light" className="bg-paper px-6 pt-20 pb-36 text-ink md:px-12 md:pt-28 md:pb-52">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <p className="font-mono text-[0.7rem] tracking-[0.25em] text-ink/55 uppercase">Agents IA sur mesure</p>
            <h2 className="font-display mt-6 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] font-semibold tracking-tight text-balance">
              Un assistant qui travaille comme vous.
            </h2>
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7" delay={0.12}>
            <p className="text-base leading-relaxed text-ink md:text-lg">
              {"Un agent IA est un assistant num\u00e9rique. Il apprend votre fa\u00e7on de travailler, puis s\u2019occupe \u00e0 votre place des t\u00e2ches qui reviennent chaque jour."}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink/60 md:text-base">
              {"Imaginez un employ\u00e9 qui ne dort jamais, n\u2019oublie rien, et vous pr\u00e9vient seulement quand une d\u00e9cision vous revient."}
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 border-b border-ink/15 md:mt-20">
          {points.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.08}>
              <li className="grid gap-3 border-t border-ink/15 py-7 md:grid-cols-12 md:gap-16 md:py-9">
                <p className="font-mono text-[0.7rem] tracking-[0.25em] text-[#4264a0] md:col-span-1 md:pt-1.5">{p.n}</p>
                <p className="font-display text-lg font-semibold tracking-tight md:col-span-5 md:col-start-2 md:text-xl">{p.title}</p>
                <p className="text-sm leading-relaxed text-ink/65 md:col-span-5 md:col-start-8 md:text-base">{p.text}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AgentNtoma() {
  return (
    <section data-theme="dark" className="bg-ink px-6 pt-20 pb-56 text-paper md:px-12 md:pt-24 md:pb-80">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <div className="grid gap-8 border-t border-paper/15 pt-10 md:grid-cols-12 md:items-center md:gap-16 md:pt-12">
            <div className="md:col-span-4">
              <div className="flex items-center gap-5">
                <Image src="/images/ntoma-face.jpg" alt="Ntoma" width={88} height={88} className="size-20 shrink-0 rounded-full border border-paper/25 object-cover md:size-[5.5rem]" />
                <div>
                  <p className="font-mono text-[0.7rem] tracking-[0.25em] text-accent-soft uppercase">{"D\u00e9j\u00e0 en service"}</p>
                  <h2 className="font-display mt-3 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] font-semibold tracking-tight">Ntoma</h2>
                </div>
              </div>
            </div>
            <div className="md:col-span-5">
              <p className="text-base leading-relaxed text-paper md:text-lg">
                {"Notre agent de gestion des e-mails lit votre bo\u00eete, rep\u00e8re les messages urgents et pr\u00e9pare vos r\u00e9ponses."}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-paper/60 md:text-base">
                {"Vous validez avant l\u2019envoi. Il fonctionne sur Mvet, notre plateforme d\u2019agents."}
              </p>
            </div>
            <div className="md:col-span-3 md:text-right">
              <Link
                href="/#produit"
                className="inline-block rounded-full border border-paper/30 px-5 py-2.5 text-sm transition-colors duration-300 hover:border-white hover:text-white"
              >
                {"D\u00e9couvrir Ntoma \u2192"}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}