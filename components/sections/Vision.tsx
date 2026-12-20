import { HoverText } from "@/components/ui/HoverText";
import { SectionFade } from "@/components/ui/SectionFade";
import { VisionCube } from "@/components/animations/VisionCube";

const chips = ["E-mails", "Factures", "Rapports"];

const pillars = [
  { n: "01", t: "Des outils qui évoluent avec vous", d: "Nous concevons des outils utiles, qui s’adaptent aux besoins de l’utilisateur au fil du temps. On construit une fois pour améliorer à vie, au lieu de reconstruire dès que le besoin change." },
  { n: "02", t: "Une automatisation qui assiste", d: "Nous créons des environnements productifs, où des outils intelligents assistent l’utilisateur. Ils prennent en charge les tâches répétitives pour lui permettre de se concentrer sur l’essentiel." },
];

const css = [
  ...chips.map((_, i) => `@keyframes vc${i}{0%{left:0;opacity:0}8%{opacity:1}62%{opacity:1}78%{left:calc(100% - 150px);opacity:0}100%{left:calc(100% - 150px);opacity:0}}`),
  "@keyframes vp{0%,100%{opacity:.4;transform:scale(1)}50%{opacity:1;transform:scale(1.7)}}",
  "@keyframes vd{0%{transform:translateX(0)}100%{transform:translateX(-60px)}}",
  "@media (prefers-reduced-motion:reduce){.vis-a{animation:none!important;opacity:1!important}.vis-a[style*=left]{left:0!important}}",
].join("");

function Waves() {
  const paths = Array.from({ length: 16 }, (_, i) => {
    const y = 60 + i * 34;
    return `M-100 ${y} C 250 ${y - 70}, 520 ${y + 70}, 800 ${y} S 1250 ${y - 60}, 1540 ${y + 10}`;
  });
  return (
    <svg className="vis-a absolute inset-x-0 bottom-0 h-[70%] w-[110%]" style={{ animation: "vd 28s ease-in-out infinite alternate" }} viewBox="0 0 1440 640" preserveAspectRatio="none" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1">
      {paths.map((d, i) => <path key={i} d={d} strokeOpacity={0.35 + (i / 16) * 0.65} />)}
    </svg>
  );
}

export function Vision() {
  const mask = "radial-gradient(ellipse 85% 75% at 60% 85%, #000 0%, transparent 100%)";
  return (
    <section data-theme="dark" className="relative isolate overflow-hidden bg-graphite px-6 pt-20 pb-72 text-paper md:px-12 md:pt-24 md:pb-[25rem]">
      <style>{css}</style>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0" style={{ maskImage: mask, WebkitMaskImage: mask }}>
          <Waves />
        </div>
        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1.5px)", backgroundSize: "26px 26px", maskImage: "radial-gradient(ellipse 50% 60% at 85% 20%, #000, transparent 100%)", WebkitMaskImage: "radial-gradient(ellipse 50% 60% at 85% 20%, #000, transparent 100%)" }} />
        <div className="absolute -top-40 -left-32 h-[480px] w-[620px] rounded-full opacity-[0.06] blur-[110px]" style={{ background: "radial-gradient(circle, #fff, transparent 70%)" }} />
      </div>

      <div className="mx-auto grid max-w-[1400px] items-center gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <p className="font-mono text-xs tracking-[0.3em] uppercase opacity-60">05 — Notre vision</p>
          <HoverText as="h2" className="font-display mt-5 text-[clamp(1.625rem,2.8vw,2.5rem)] leading-[1.1] font-semibold tracking-tight text-balance">
            Construire une fois, améliorer pour toujours.
          </HoverText>
          <div className="mt-8">
            {pillars.map((p) => (
              <div key={p.n} className="group border-t border-white/15 py-5 transition-colors duration-500 last:border-b">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[0.65rem] tracking-[0.3em] opacity-40">{p.n}</span>
                  <h3 className="font-display text-base font-semibold tracking-tight md:text-lg">{p.t}</h3>
                </div>
                <p className="mt-2 pl-9 text-[0.8rem] leading-relaxed text-paper/60 transition-colors duration-500 group-hover:text-paper/90 md:text-sm">{p.d}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden md:col-span-7 md:col-start-6 md:block">
          <div className="rounded-2xl border border-white/10 bg-ink/40 p-6 backdrop-blur-sm">
            <div aria-hidden="true" className="flex items-center justify-between font-mono text-[0.65rem] tracking-[0.3em] uppercase opacity-50">
              <span>Un outil, des modules</span>
              <span className="hidden lg:inline">Glissez · cliquez</span>
            </div>

            <VisionCube />

            <div aria-hidden="true" className="mt-2 border-t border-white/10 pt-5">
              <div className="mb-3 font-mono text-[0.65rem] tracking-[0.3em] uppercase opacity-50">Les tâches répétitives, prises en charge</div>
              <div className="relative h-10">
                <span className="absolute inset-x-0 top-1/2 h-px bg-white/15" />
                {chips.map((c, i) => (
                  <span key={c} className="vis-a absolute top-1/2 w-[110px] -translate-y-1/2 rounded-md border border-white/20 bg-graphite px-3 py-1.5 text-center text-[0.7rem] opacity-0" style={{ animation: `vc${i} 9s linear infinite`, animationDelay: `${i * -3}s` }}>{c}</span>
                ))}
                <span className="absolute top-1/2 right-0 flex -translate-y-1/2 items-center gap-2.5 rounded-md border border-white/40 bg-white/10 px-4 py-2 text-[0.7rem] font-medium">
                  <span className="vis-a size-2 rounded-full bg-paper" style={{ animation: "vp 2.4s ease-in-out infinite" }} />
                  L’essentiel
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden="true" data-keep="" className="pointer-events-none absolute inset-x-0 -bottom-px z-[1] h-[calc(12rem+1px)] md:h-[calc(18rem+1px)]" style={{ background: "linear-gradient(to bottom, color-mix(in srgb, var(--color-paper) 0%, transparent) 0%, color-mix(in srgb, var(--color-paper) 1%, transparent) 7%, color-mix(in srgb, var(--color-paper) 5%, transparent) 14%, color-mix(in srgb, var(--color-paper) 10%, transparent) 21%, color-mix(in srgb, var(--color-paper) 18%, transparent) 29%, color-mix(in srgb, var(--color-paper) 26%, transparent) 36%, color-mix(in srgb, var(--color-paper) 35%, transparent) 43%, color-mix(in srgb, var(--color-paper) 45%, transparent) 50%, color-mix(in srgb, var(--color-paper) 55%, transparent) 57%, color-mix(in srgb, var(--color-paper) 65%, transparent) 64%, color-mix(in srgb, var(--color-paper) 74%, transparent) 71%, color-mix(in srgb, var(--color-paper) 82%, transparent) 79%, color-mix(in srgb, var(--color-paper) 90%, transparent) 86%, color-mix(in srgb, var(--color-paper) 95%, transparent) 93%, color-mix(in srgb, var(--color-paper) 100%, transparent) 100%)" }} />
    </section>
  );
}