"use client";

import { SectionFade } from "@/components/ui/SectionFade";
import { useRef } from "react";
import Image from "next/image";
import { HoverText } from "@/components/ui/HoverText";

const MVET_URL = "https://mvet.tech/";
const MINT = "#c5dfc5";

const agents = [
  { name: "Ntoma", image: "/images/mvet/agent-ntoma.jpg", role: "Gestion intelligente des e-mails", text: "Trie votre boîte mail, résume, prépare les réponses. Vous validez.", live: true },
  { name: "Nkare", image: "/images/mvet/agent-nkare.jpg", role: "Budgets et projets", text: "Suivi des factures, des dépenses et des écarts budgétaires.", live: false },
  { name: "Ntem", image: "/images/mvet/agent-ntem.jpg", role: "Transcription et contenus", text: "Réunions transcrites et transformées en comptes rendus.", live: false },
];

const principles = [
  ["01", "Centralisation", "Tous vos agents dans un seul espace de travail."],
  ["02", "Spécialisation", "Une mission précise pour chaque agent."],
  ["03", "Automatisation", "Les tâches répétitives prises en charge, avec votre validation."],
];

export function MvetProduct() {
  const stage = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !stage.current || !tilt.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const b = stage.current.getBoundingClientRect();
    const px = (e.clientX - b.left) / b.width - 0.5;
    const py = (e.clientY - b.top) / b.height - 0.5;
    tilt.current.style.transform = `rotateY(${px * 9}deg) rotateX(${-py * 7}deg)`;
    stage.current.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
    stage.current.style.setProperty("--my", `${(py + 0.5) * 100}%`);
  };
  const leave = () => {
    if (tilt.current) tilt.current.style.transform = "rotateY(0deg) rotateX(0deg)";
  };

  return (
    <section id="produit" data-theme="dark" className="relative isolate overflow-hidden bg-[#0e1411] px-6 pt-28 pb-72 text-paper md:px-12 md:pt-40 md:pb-[25rem]">

      <div className="mx-auto grid max-w-[1400px] items-center gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-mono text-xs tracking-[0.3em] uppercase opacity-60">04 — Nos produits</p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/60">Les produits développés par Novus, pensés pour des besoins réels.</p>

          <div className="mt-8 flex items-center gap-3">
            <Image src="/images/mvet/logo.png" alt="" width={72} height={72} className="size-9 object-contain" />
            <span className="font-display text-lg font-semibold tracking-tight">Mvet.ai</span>
            <span className="rounded-full border border-white/20 px-3 py-1 text-[0.65rem] tracking-[0.2em] uppercase opacity-70">by Novus</span>
          </div>

          <HoverText as="h2" className="font-display mt-8 text-[clamp(1.625rem,2.8vw,2.5rem)] leading-[1.12] font-semibold tracking-tight text-balance">
            Des agents IA qui prennent une part du travail à votre place.
          </HoverText>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-paper/65 md:text-[0.95rem]">
            Mvet réunit des agents spécialisés dans un seul espace de travail. Ils analysent, préparent et exécutent. Vous gardez la décision.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a href={MVET_URL} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3 rounded-full border px-7 py-3.5 text-sm font-medium text-[#0e1411] transition-colors duration-300 hover:bg-transparent hover:text-white" style={{ background: MINT, borderColor: MINT }}>
              <span className="transition-colors duration-300 group-hover:text-white">Découvrir Mvet</span>
              <span aria-hidden="true" className="transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white">↗</span>
            </a>
            <span className="flex items-center gap-2 text-xs text-paper/55">
              <span className="size-1.5 rounded-full" style={{ background: MINT }} />
              Ntoma est disponible
            </span>
          </div>
        </div>

        <div ref={stage} onPointerMove={move} onPointerLeave={leave} className="group relative md:col-span-6 md:col-start-7" style={{ perspective: "1400px" }}>
          <div ref={tilt} className="relative transition-transform duration-300 ease-out will-change-transform" style={{ transformStyle: "preserve-3d" }}>
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#121a16] shadow-[0_50px_100px_-40px_rgba(0,0,0,0.8)]">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="mx-auto rounded-full bg-white/5 px-4 py-1 text-[0.7rem] text-paper/50">mvet.ai</span>
              </div>
              <div className="relative aspect-[1897/957] overflow-hidden">
                <Image src="/images/mvet/hero.png" alt="Aperçu de la plateforme Mvet" fill sizes="(min-width: 768px) 58vw, 100vw" quality={100} className="scale-[1.05] object-cover" />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(197,223,197,0.14), transparent 60%)" }} />
              </div>
            </div>

            <div className="absolute -bottom-8 -left-6 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#0e1411]/90 py-2 pr-5 pl-2 shadow-2xl backdrop-blur-md md:flex" style={{ transform: "translateZ(80px)" }}>
              <Image src="/images/mvet/agent-ntoma.jpg" alt="Ntoma" width={112} height={112} className="size-14 rounded-full object-cover" />
              <div>
                <p className="font-display text-sm font-semibold">Ntoma</p>
                <p className="text-[0.7rem] text-paper/60">Votre agent e-mails</p>
              </div>
            </div>

            <div className="absolute top-10 -right-4 hidden items-center gap-2 rounded-full border border-white/10 bg-[#0e1411]/90 px-3 py-1.5 text-[0.7rem] shadow-2xl backdrop-blur-md md:flex" style={{ transform: "translateZ(50px)" }}>
              <span className="size-2 rounded-full bg-[#e5b567]" />
              Réponse en attente de validation
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:col-span-12 md:grid-cols-3">
          {agents.map((a) => (
            <article key={a.name} className={`group/a relative overflow-hidden rounded-2xl p-7 transition-colors duration-500 ${a.live ? "border border-[#c5dfc5]/40 bg-[#c5dfc5]/[0.06] hover:bg-transparent" : "border border-dashed border-white/15 hover:bg-white/[0.02]"}`}>
              <div className="flex items-center justify-between">
                <Image src={a.image} alt="" width={112} height={112} className={`size-14 rounded-full object-cover ${a.live ? "" : "opacity-60 grayscale"}`} />
                <span className={`rounded-full px-3 py-1 text-[0.65rem] tracking-[0.2em] uppercase ${a.live ? "text-[#0e1411]" : "border border-white/20 text-paper/55"}`} style={a.live ? { background: MINT } : undefined}>
                  {a.live ? "Disponible" : "Bientôt"}
                </span>
              </div>
              <h3 className="font-display mt-6 text-xl font-semibold tracking-tight">{a.name}</h3>
              <p className="mt-1 text-xs tracking-[0.2em] uppercase opacity-50">{a.role}</p>
              <p className={`mt-4 text-sm leading-relaxed ${a.live ? "text-paper/75" : "text-paper/50"}`}>{a.text}</p>
            </article>
          ))}
        </div>

        <div className="grid gap-8 border-t border-white/10 pt-10 md:col-span-12 md:grid-cols-3">
          {principles.map(([n, t, d]) => (
            <div key={n}>
              <p className="font-mono text-xs tracking-[0.3em] opacity-40">{n}</p>
              <p className="font-display mt-3 text-base font-semibold">{t}</p>
              <p className="mt-1 text-sm text-paper/55">{d}</p>
            </div>
          ))}
        </div>
      </div>
      <SectionFade to="var(--color-graphite)" />
    </section>
  );
}
