"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const DURATION = 1100;
const EASE = "cubic-bezier(0.65, 0, 0.35, 1)";
// Part du diametre du trou (rayon minimal 250/800) : sert a calculer la taille du masque
const HOLE = 0.58;

// Forme organique pre-calculee une seule fois, puis simplement agrandie
const shape =
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 800'>" +
  "<filter id='f' x='-20%' y='-20%' width='140%' height='140%'>" +
  "<feTurbulence type='fractalNoise' baseFrequency='0.012' numOctaves='3' seed='7'/>" +
  "<feDisplacementMap in='SourceGraphic' scale='90' xChannelSelector='R' yChannelSelector='G'/>" +
  "<feGaussianBlur stdDeviation='2'/></filter>" +
  "<circle cx='400' cy='400' r='300' filter='url(#f)'/></svg>";
const MASK = `url("data:image/svg+xml,${encodeURIComponent(shape)}")`;

const css = `
::view-transition-old(root){animation:none;mix-blend-mode:normal;}
::view-transition-new(root){
  animation:none;mix-blend-mode:normal;
  -webkit-mask-image:${MASK};mask-image:${MASK};
  -webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;
  -webkit-mask-size:1px 1px;mask-size:1px 1px;
}
`;

const frames = (n: number) =>
  new Promise<void>((res) => {
    const step = (k: number) => (k <= 0 ? res() : setTimeout(() => step(k - 1), 16));
    step(n);
  });

type VT = { ready: Promise<void>; finished: Promise<void> };

export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const busy = useRef(false);
  const arrived = useRef<(() => void) | null>(null);

  useEffect(() => {
    arrived.current?.();
    arrived.current = null;
  }, [pathname]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (reduce.matches || busy.current) return;
      const start = (document as unknown as { startViewTransition?: (cb: () => Promise<void>) => VT }).startViewTransition;
      if (typeof start !== "function") return;

      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download") || a.hasAttribute("data-no-transition")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;

      e.preventDefault();
      e.stopPropagation();
      busy.current = true;

      let x = e.clientX;
      let y = e.clientY;
      if (e.detail === 0) {
        const r = a.getBoundingClientRect();
        x = r.left + r.width / 2;
        y = r.top + r.height / 2;
      }
      const W = window.innerWidth;
      const H = window.innerHeight;
      const rMax = Math.hypot(Math.max(x, W - x), Math.max(y, H - y));
      const S = Math.ceil((2 * rMax) / HOLE);
      const href = url.pathname + url.search + url.hash;

      const vt = start.call(document, async () => {
        const nav = new Promise<void>((res) => {
          arrived.current = res;
          window.setTimeout(res, 2500);
        });
        router.push(href);
        await nav;
        await frames(2);
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
        ScrollTrigger.refresh();
      });

      vt.ready
        .then(() => {
          document.documentElement.animate(
            {
              maskSize: ["1px 1px", `${S}px ${S}px`],
              maskPosition: [`${x}px ${y}px`, `${x - S / 2}px ${y - S / 2}px`],
              webkitMaskSize: ["1px 1px", `${S}px ${S}px`],
              webkitMaskPosition: [`${x}px ${y}px`, `${x - S / 2}px ${y - S / 2}px`],
            } as unknown as PropertyIndexedKeyframes,
            { duration: DURATION, easing: EASE, fill: "forwards", pseudoElement: "::view-transition-new(root)" }
          );
        })
        .catch(() => {});

      vt.finished.finally(() => {
        busy.current = false;
        ScrollTrigger.refresh();
      });
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}