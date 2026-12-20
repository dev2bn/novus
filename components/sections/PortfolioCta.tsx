import Link from "next/link";

export function PortfolioCta() {
  return (
    <Link href="/contact" className="group mx-auto mt-20 flex max-w-4xl flex-col gap-8 rounded-2xl border border-ink/20 bg-ink p-7 text-paper backdrop-blur-md transition-colors duration-500 hover:bg-ink/60 md:flex-row md:items-center md:justify-between md:p-10">
      <span className="block">
        <span className="block text-xs tracking-[0.3em] uppercase opacity-60">Votre projet</span>
        <span className="font-display mt-3 block text-2xl leading-tight font-bold tracking-tight md:text-4xl">
          Le prochain sur cette page,
          <span className="block opacity-60">c’est le vôtre.</span>
        </span>
      </span>
      <span className="flex shrink-0 items-center gap-4 text-sm font-medium">
        Parlons de votre projet
        <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-full border border-current text-lg transition-transform duration-500 group-hover:rotate-45">↗</span>
      </span>
    </Link>
  );
}