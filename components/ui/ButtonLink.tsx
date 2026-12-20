import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Tone = "onDark" | "onLight";

type LinkProps = {
  href: string;
  tone: Tone;
  children: ReactNode;
};

const solid: Record<Tone, string> = {
  onDark: "bg-white text-ink ring-1 ring-inset ring-white hover:bg-transparent hover:text-white",
  onLight: "bg-ink text-paper ring-1 ring-inset ring-ink hover:bg-transparent hover:text-ink",
};

const text: Record<Tone, string> = {
  onDark: "text-paper",
  onLight: "text-ink",
};

const arrow =
  "transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5";

export function ButtonLink({ href, tone, children }: LinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition-colors duration-300 ${solid[tone]}`}
    >
      {children}
      <ArrowUpRight size={16} className={arrow} />
    </Link>
  );
}

export function TextLink({ href, tone, children }: LinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-sm font-medium underline-offset-8 hover:underline ${text[tone]}`}
    >
      {children}
      <ArrowUpRight size={16} className={arrow} />
    </Link>
  );
}