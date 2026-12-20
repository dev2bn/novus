import Image from "next/image";
import { HoverText } from "@/components/ui/HoverText";
import type { ReactNode } from "react";
import { Reveal } from "@/components/animations/Reveal";

type PageIntroProps = {
  kicker: string;
  title: string;
  image?: string;
  children?: ReactNode;
};

export function PageIntro({ kicker, title, image, children }: PageIntroProps) {
  return (
    <section
      data-theme="dark"
      className={`bg-ink px-6 pt-40 text-paper md:px-12 md:pt-48${image ? " relative isolate overflow-hidden pb-56 md:pb-72" : " pb-24 md:pb-32"}`}
    >
      {image && (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
        </>
      )}
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.25em] text-steel uppercase">{kicker}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <HoverText as="h1" className="font-display mt-8 max-w-4xl text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.05] font-semibold tracking-tight">{title}</HoverText>
        </Reveal>
        {children && (
          <Reveal className="mt-10 max-w-xl text-base leading-relaxed text-steel md:text-lg" delay={0.2}>
            {children}
          </Reveal>
        )}
      </div>
    </section>
  );
}