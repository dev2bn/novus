"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Reveal } from "@/components/animations/Reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const captions = [
  "Les messages arrivent de partout, dans le d\u00e9sordre. Il faut tout lire, tout trier, tout retenir.",
  "L\u2019agent entre en sc\u00e8ne : il trie les messages et r\u00e9pond aux questions courantes.",
  "Chaque commande est not\u00e9e, le stock se met \u00e0 jour, la facture se pr\u00e9pare. Sans que vous y pensiez.",
  "Une seule chose vous revient : la d\u00e9cision. Vous validez d\u2019un geste.",
];

export function AgentDefinition() {
  return (
    <section data-theme="light" className="bg-paper px-6 pt-24 pb-56 text-ink md:px-12 md:pt-36 md:pb-80">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-6">
            <p className="font-mono text-xs tracking-[0.25em] text-ink/60 uppercase">Agents IA sur mesure</p>
            <h2 className="font-display mt-8 text-[clamp(2rem,4.6vw,4.25rem)] leading-[1.05] font-semibold tracking-tight text-balance">
              Un assistant qui travaille comme vous.
            </h2>
          </Reveal>
          <Reveal className="md:col-span-5 md:col-start-8" delay={0.15}>
            <p className="font-display text-xl leading-snug font-semibold tracking-tight md:text-2xl">
              {"Un agent IA est un assistant num\u00e9rique. Il apprend votre fa\u00e7on de travailler, puis s\u2019occupe \u00e0 votre place des t\u00e2ches qui reviennent chaque jour."}
            </p>
            <p className="mt-6 text-base leading-relaxed text-ink/70 md:text-lg">
              {"Imaginez un employ\u00e9 qui ne dort jamais, n\u2019oublie rien, et vous pr\u00e9vient seulement quand une d\u00e9cision vous revient."}
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:mt-24 md:grid-cols-2 md:gap-8">
          <Reveal>
            <article className="h-full rounded-xl border border-ink bg-ink p-7 text-paper md:p-9">
              <p className="font-mono text-xs tracking-[0.25em] text-accent-soft uppercase">Notre promesse</p>
              <p className="font-display mt-6 text-2xl font-semibold tracking-tight md:text-3xl">
                {"Con\u00e7u \u00e0 partir de vos habitudes."}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-paper/75 md:text-base">
                {"Nous concevons votre agent \u00e0 partir de votre fa\u00e7on de travailler, pour automatiser tout ce qui peut l\u2019\u00eatre, et rien que \u00e7a."}
              </p>
            </article>
          </Reveal>
          <Reveal delay={0.12}>
            <article className="h-full rounded-xl border border-ink/15 p-7 md:p-9">
              <p className="font-mono text-xs tracking-[0.25em] text-ink/50 uppercase">Vous gardez la main</p>
              <p className="font-display mt-6 text-2xl font-semibold tracking-tight md:text-3xl">
                {"L\u2019agent pr\u00e9pare, vous validez."}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink/70 md:text-base">
                {"Les actions importantes ne partent jamais sans votre accord."}
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function AgentScene() {
  const root = useRef<HTMLElement>(null);
  const [scene, setScene] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const on = () => setScene(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useGSAP(
    () => {
      if (!scene) return;
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const out = el.querySelector<HTMLElement>(".sc-count")!;
      const cnt = { v: 0 };
      const paint = () => {
        out.textContent = String(Math.round(cnt.v));
      };

      gsap.set(q(".sc-cap"), { autoAlpha: 0 });
      gsap.set(q(".sc-cap-0"), { autoAlpha: 1 });
      gsap.set(q(".sc-msg"), { autoAlpha: 0, y: 16 });
      gsap.set(q(".sc-reply"), { autoAlpha: 0, y: 12 });
      gsap.set(q(".sc-badge"), { autoAlpha: 0 });
      gsap.set(q(".sc-ledger"), { autoAlpha: 0 });
      gsap.set(q(".sc-row"), { autoAlpha: 0, x: -16 });
      gsap.set(q(".sc-valid"), { autoAlpha: 0, y: 24 });
      gsap.set(q(".sc-ok"), { autoAlpha: 0 });
      gsap.set(q(".sc-bar"), { scaleX: 0 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: q(".sc-stage")[0], start: "top top", end: "+=480%", scrub: 1, pin: true, anticipatePin: 1 },
      });

      tl.to(q(".sc-bar"), { scaleX: 1, duration: 12.5 }, 0);

      // 1. Le chaos : les messages arrivent un par un, apres un temps mort
      tl.to(q(".sc-msg"), { autoAlpha: 1, y: 0, stagger: 0.7, duration: 0.5 }, 1);
      tl.to(cnt, { v: 12, duration: 3.5, onUpdate: paint }, 1);

      // 2. L'agent entre
      tl.to(q(".sc-cap-0"), { autoAlpha: 0, duration: 0.3 }, 5.2);
      tl.to(q(".sc-cap-1"), { autoAlpha: 1, duration: 0.3 }, 5.4);
      tl.to(q(".sc-badge"), { autoAlpha: 1, duration: 0.3 }, 5.4);
      tl.to(q(".sc-reply"), { autoAlpha: 1, y: 0, stagger: 0.5, duration: 0.5 }, 5.6);
      tl.to(cnt, { v: 3, duration: 2, onUpdate: paint }, 5.6);

      // 3. Le travail invisible
      tl.to(q(".sc-cap-1"), { autoAlpha: 0, duration: 0.3 }, 7.8);
      tl.to(q(".sc-cap-2"), { autoAlpha: 1, duration: 0.3 }, 8);
      tl.to(q(".sc-chat"), { autoAlpha: 0, duration: 0.4 }, 7.8);
      tl.to(q(".sc-ledger"), { autoAlpha: 1, duration: 0.4 }, 8.1);
      tl.to(q(".sc-row"), { autoAlpha: 1, x: 0, stagger: 0.5, duration: 0.5 }, 8.3);

      // 4. Validation
      tl.to(q(".sc-cap-2"), { autoAlpha: 0, duration: 0.3 }, 10);
      tl.to(q(".sc-cap-3"), { autoAlpha: 1, duration: 0.3 }, 10.2);
      tl.to(q(".sc-valid"), { autoAlpha: 1, y: 0, duration: 0.6 }, 10.2);
      tl.to(q(".sc-btn"), { scale: 0.92, duration: 0.2 }, 11.2);
      tl.to(q(".sc-btn"), { scale: 1, duration: 0.2 }, 11.4);
      tl.to(q(".sc-ok"), { autoAlpha: 1, duration: 0.3 }, 11.4);
      tl.to(cnt, { v: 0, duration: 0.8, onUpdate: paint }, 11.4);
      tl.to({}, { duration: 1 });
    },
    { scope: root, dependencies: [scene] }
  );

  const bubble = "rounded-2xl rounded-tl-sm bg-white/10 px-3 py-2 text-xs leading-snug text-paper";
  const reply = "sc-reply ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-accent-soft px-3 py-2 text-xs leading-snug text-ink";

  return (
    <section ref={root} data-theme="dark" className="relative bg-ink px-6 text-paper md:px-12">
      <div className="sc-stage mx-auto grid max-w-[1400px] items-center gap-12 py-24 md:min-h-screen md:grid-cols-12 md:gap-16 md:pt-36 md:pb-16">
        <div className="md:col-span-6">
          <p className="font-mono text-xs tracking-[0.25em] text-accent-soft uppercase">Mise en situation</p>
          <h2 className="font-display mt-8 text-[clamp(2rem,4.4vw,4rem)] leading-[1.05] font-semibold tracking-tight text-balance">
            {"Une journ\u00e9e de commer\u00e7ante."}
          </h2>

          {scene ? (
            <div className="mt-10 grid">
              {captions.map((c, i) => (
                <p key={i} className={`sc-cap sc-cap-${i} font-display col-start-1 row-start-1 max-w-lg text-xl leading-snug font-semibold tracking-tight text-paper md:text-2xl`}>
                  {c}
                </p>
              ))}
            </div>
          ) : (
            <ol className="mt-10 space-y-8">
              {captions.map((c, i) => (
                <li key={i} className="flex gap-5 border-t border-paper/15 pt-6">
                  <span className="font-mono text-xs tracking-[0.25em] text-accent-soft">{"0" + (i + 1)}</span>
                  <p className="font-display text-xl leading-snug font-semibold tracking-tight text-paper">{c}</p>
                </li>
              ))}
            </ol>
          )}

          {scene && (
            <div aria-hidden="true" className="mt-12 h-px max-w-lg bg-paper/15">
              <div className="sc-bar h-px origin-left bg-accent-soft" />
            </div>
          )}
        </div>

        {scene && (
          <div aria-hidden="true" className="flex justify-center md:col-span-6">
            <div className="relative h-[540px] w-[290px] overflow-hidden rounded-[2.5rem] border border-white/15 bg-white/[0.04] p-4">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[0.65rem] tracking-[0.2em] text-paper/60 uppercase">Messages non lus</p>
                <span className="sc-count rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-ink">0</span>
              </div>
              <p className="sc-badge mt-2 text-[0.65rem] tracking-[0.2em] text-accent-soft uppercase">{"Agent actif"}</p>

              <div className="sc-chat absolute inset-x-4 top-20 flex flex-col gap-2.5">
                <p className={`sc-msg ${bubble}`}>{"Amina : C\u2019est combien le sac ?"}</p>
                <p className={reply}>{"Bonjour ! Je vous envoie la liste des tarifs."}</p>
                <p className={`sc-msg ${bubble}`}>{"Jo\u00ebl : Je veux 3 sacs de riz"}</p>
                <p className={reply}>{"Bien not\u00e9 : 3 sacs. Je vous confirme."}</p>
                <p className={`sc-msg ${bubble}`}>{"Estelle : Vous livrez o\u00f9 ?"}</p>
                <p className={reply}>{"Nous livrons dans votre quartier."}</p>
                <p className={`sc-msg ${bubble}`}>{"Marc : Encore du poisson ?"}</p>
                <p className={`sc-msg ${bubble}`}>{"Nadia : Ma commande, c\u2019est pour quand ?"}</p>
              </div>

              <div className="sc-ledger absolute inset-x-4 top-20 space-y-2.5">
                <p className="font-mono text-[0.65rem] tracking-[0.2em] text-paper/60 uppercase">{"Carnet de la journ\u00e9e"}</p>
                <p className="sc-row rounded-xl border border-white/15 px-3 py-2.5 text-xs">{"Jo\u00ebl \u00b7 3 sacs de riz \u00b7 enregistr\u00e9"}</p>
                <p className="sc-row rounded-xl border border-white/15 px-3 py-2.5 text-xs">{"Stock de riz \u00b7 mis \u00e0 jour"}</p>
                <p className="sc-row rounded-xl border border-white/15 px-3 py-2.5 text-xs">{"Facture \u00b7 pr\u00eate \u00e0 envoyer"}</p>
              </div>

              <div className="sc-valid absolute inset-x-4 bottom-4 rounded-2xl border border-accent-soft/50 bg-ink/90 p-4">
                <p className="text-sm font-semibold">{"Confirmer la livraison \u00e0 15 h ?"}</p>
                <div className="mt-4 flex gap-2">
                  <span className="sc-btn rounded-full bg-accent-soft px-4 py-1.5 text-xs font-semibold text-ink">Valider</span>
                  <span className="rounded-full border border-white/25 px-4 py-1.5 text-xs">Modifier</span>
                </div>
                <p className="sc-ok mt-3 text-xs text-accent-soft">{"\u2713 Valid\u00e9"}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function AgentNtoma() {
  return (
    <section data-theme="dark" className="bg-ink px-6 pt-24 pb-56 text-paper md:px-12 md:pt-36 md:pb-80">
      <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-5">
          <p className="font-mono text-xs tracking-[0.25em] text-accent-soft uppercase">{"D\u00e9j\u00e0 en service"}</p>
          <h2 className="font-display mt-8 text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.02] font-semibold tracking-tight">Ntoma.</h2>
        </Reveal>
        <Reveal className="md:col-span-6 md:col-start-7" delay={0.15}>
          <p className="font-display text-xl leading-snug font-semibold tracking-tight md:text-2xl">
            {"Notre agent de gestion des e-mails lit votre bo\u00eete, rep\u00e8re les messages urgents et pr\u00e9pare vos r\u00e9ponses."}
          </p>
          <p className="mt-6 text-base leading-relaxed text-paper/70 md:text-lg">
            {"Vous validez avant l\u2019envoi. Il fonctionne sur Mvet, notre plateforme d\u2019agents."}
          </p>
          <Link
            href="/#produit"
            className="mt-10 inline-block rounded-full border border-paper/30 px-6 py-3 text-sm transition-colors duration-300 hover:border-white hover:text-white"
          >
            {"D\u00e9couvrir Ntoma"}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}