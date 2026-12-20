import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Parlez-nous de votre projet : votre activit\u00e9, vos objectifs, vos d\u00e9lais et votre budget. Nous revenons vers vous pour une entrevue en visio ou en pr\u00e9sentiel.",
};

const next = [
  "Nous lisons votre demande avec attention.",
  "Nous revenons vers vous pour confirmer la date de l\u2019entrevue.",
  "Nous \u00e9changeons en visio ou en pr\u00e9sentiel, selon votre pr\u00e9f\u00e9rence.",
];

export default function Page() {
  return (
    <main>
      <section data-theme="dark" className="relative overflow-hidden bg-ink px-6 pt-36 pb-24 text-paper md:px-12 md:pt-48 md:pb-32">
        <div aria-hidden="true" className="pointer-events-none absolute top-0 left-0 h-[560px] w-[760px] -translate-x-1/3 -translate-y-1/3 rounded-full opacity-30 blur-[150px]" style={{ background: "radial-gradient(circle, #4264a0, transparent 70%)" }} />
        <div className="relative mx-auto grid max-w-[1400px] gap-14 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <p className="font-mono text-[0.7rem] tracking-[0.25em] text-accent-soft uppercase">Contact</p>
              <h1 className="font-display mt-6 text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.05] font-semibold tracking-tight text-balance">
                {"Parlons de votre projet."}
              </h1>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-paper/70">
                {"Dites-nous qui vous \u00eates, ce que vous voulez construire, dans quels d\u00e9lais et avec quel budget. Plus c\u2019est clair, plus notre premier \u00e9change sera utile."}
              </p>

              <ol className="mt-12 space-y-5 border-t border-paper/15 pt-8">
                {next.map((t, i) => (
                  <li key={i} className="flex gap-5">
                    <span className="font-mono text-[0.7rem] tracking-[0.25em] text-accent-soft md:pt-0.5">{"0" + (i + 1)}</span>
                    <p className="max-w-xs text-sm leading-relaxed text-paper/70">{t}</p>
                  </li>
                ))}
              </ol>

              <p className="mt-10 font-mono text-[0.65rem] tracking-[0.2em] text-paper/45 uppercase">{"Ou \u00e9crivez-nous"}</p>
              <a href="mailto:contact@novus-wd.tech" className="mt-2 inline-block text-sm text-paper underline decoration-paper/30 underline-offset-4 transition-colors hover:decoration-accent-soft">
                contact@novus-wd.tech
              </a>
            </div>
          </div>

          <div className="md:col-span-8">
            <div className="rounded-3xl bg-white/[0.03] p-7 ring-1 ring-paper/10 backdrop-blur-sm md:p-14">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}