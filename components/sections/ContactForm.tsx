"use client";

import { useEffect, useState } from "react";

const services = ["D\u00e9veloppement logiciel", "Digitalisation", "IA & automatisation", "Autre / pas encore d\u00e9fini"];
const deadlines = ["D\u00e8s que possible", "Sous 1 mois", "1 \u00e0 3 mois", "3 \u00e0 6 mois", "Plus tard / flexible"];
const modes = ["Visio", "Pr\u00e9sentiel", "Peu importe"];
const slots = ["Matin", "Apr\u00e8s-midi", "Fin de journ\u00e9e"];

const field =
  "w-full border-b border-paper/20 bg-transparent py-3 text-base text-paper outline-none transition-colors duration-300 placeholder:text-paper/30 focus:border-accent-soft [color-scheme:dark]";
const label = "block font-mono text-[0.65rem] tracking-[0.2em] text-paper/55 uppercase";

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={
        "rounded-full border px-4 py-2 text-sm transition-colors duration-300 " +
        (on ? "border-accent-soft bg-accent-soft/15 text-paper" : "border-paper/20 text-paper/60 hover:border-paper/50 hover:text-paper")
      }
    >
      {children}
    </button>
  );
}

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-paper/15 pt-8">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-[0.7rem] tracking-[0.25em] text-accent-soft">{n}</span>
        <h2 className="font-display text-xl font-semibold tracking-tight md:text-2xl">{title}</h2>
      </div>
      <div className="mt-8 space-y-8">{children}</div>
    </fieldset>
  );
}

export function ContactForm() {
  const [picked, setPicked] = useState<string[]>([]);
  const [deadline, setDeadline] = useState("");
  const [budgetTbd, setBudgetTbd] = useState(false);
  const [mode, setMode] = useState("");
  const [slot, setSlot] = useState("");
  const [today, setToday] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);

  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");
    const fd = new FormData(e.currentTarget);
    const payload = { ...Object.fromEntries(fd.entries()), services: picked, deadline, budgetTbd, mode, slot };
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Envoi impossible.");
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Envoi impossible.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="flex min-h-[28rem] flex-col items-start justify-center">
        <span className="flex size-14 items-center justify-center rounded-full border border-accent-soft/60 text-accent-soft">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h2 className="font-display mt-8 text-3xl font-semibold tracking-tight md:text-4xl">{"Demande bien re\u00e7ue."}</h2>
        <p className="mt-5 max-w-md text-base leading-relaxed text-paper/70">
          {"Merci pour votre confiance. Nous lisons votre demande et revenons vers vous pour confirmer l\u2019entrevue."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-14" noValidate={false}>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Site web <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Block n="01" title="Vous">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <label htmlFor="name" className={label}>{"Nom et pr\u00e9nom *"}</label>
            <input id="name" name="name" required maxLength={120} autoComplete="name" className={field} />
          </div>
          <div>
            <label htmlFor="company" className={label}>{"Entreprise *"}</label>
            <input id="company" name="company" required maxLength={160} autoComplete="organization" className={field} />
          </div>
          <div>
            <label htmlFor="role" className={label}>Fonction</label>
            <input id="role" name="role" maxLength={120} autoComplete="organization-title" className={field} />
          </div>
          <div>
            <label htmlFor="location" className={label}>Ville / pays</label>
            <input id="location" name="location" maxLength={120} className={field} />
          </div>
          <div>
            <label htmlFor="email" className={label}>{"E-mail *"}</label>
            <input id="email" name="email" type="email" required maxLength={160} autoComplete="email" className={field} />
          </div>
          <div>
            <label htmlFor="phone" className={label}>{"T\u00e9l\u00e9phone / WhatsApp"}</label>
            <input id="phone" name="phone" type="tel" maxLength={60} autoComplete="tel" className={field} />
          </div>
        </div>
      </Block>

      <Block n="02" title="Votre projet">
        <div>
          <p className={label}>{"Ce dont vous avez besoin"}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {services.map((s) => (
              <Chip key={s} on={picked.includes(s)} onClick={() => toggle(s)}>{s}</Chip>
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="message" className={label}>{"Expliquez-nous votre projet *"}</label>
          <textarea
            id="message"
            name="message"
            required
            minLength={20}
            maxLength={5000}
            rows={6}
            placeholder={"Votre activit\u00e9, ce qui ne fonctionne plus, ce que vous aimeriez obtenir\u2026"}
            className={field + " resize-y"}
          />
        </div>
      </Block>

      <Block n="03" title={"D\u00e9lais et budget"}>
        <div>
          <p className={label}>{"\u00c9ch\u00e9ance souhait\u00e9e"}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {deadlines.map((d) => (
              <Chip key={d} on={deadline === d} onClick={() => setDeadline(deadline === d ? "" : d)}>{d}</Chip>
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="budget" className={label}>{"Budget pr\u00e9vu (montant et devise)"}</label>
          <input
            id="budget"
            name="budget"
            maxLength={120}
            disabled={budgetTbd}
            placeholder={"Ex. 3\u00a0000 \u20ac ou 2\u00a0000\u00a0000 FCFA"}
            className={field + " disabled:opacity-40"}
          />
          <div className="mt-4">
            <Chip on={budgetTbd} onClick={() => setBudgetTbd(!budgetTbd)}>{"Je pr\u00e9f\u00e8re d\u00e9finir le budget avec vous"}</Chip>
          </div>
        </div>
      </Block>

      <Block n="04" title="Entrevue">
        <div>
          <p className={label}>{"Format pr\u00e9f\u00e9r\u00e9"}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {modes.map((m) => (
              <Chip key={m} on={mode === m} onClick={() => setMode(mode === m ? "" : m)}>{m}</Chip>
            ))}
          </div>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <label htmlFor="date" className={label}>{"Date souhait\u00e9e"}</label>
            <input id="date" name="date" type="date" min={today} className={field} />
          </div>
          <div>
            <p className={label}>Moment</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {slots.map((s) => (
                <Chip key={s} on={slot === s} onClick={() => setSlot(slot === s ? "" : s)}>{s}</Chip>
              ))}
            </div>
          </div>
        </div>
      </Block>

      <div className="flex flex-col gap-5 border-t border-paper/15 pt-8 md:flex-row md:items-center md:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-paper/50">
          {"Vos informations restent confidentielles et ne servent qu\u2019\u00e0 traiter votre demande."}
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-block self-start rounded-full bg-paper px-8 py-4 text-sm font-medium text-ink transition-opacity duration-300 hover:opacity-85 disabled:opacity-50 md:self-auto"
        >
          {status === "sending" ? "Envoi en cours\u2026" : "Envoyer ma demande \u2192"}
        </button>
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-xl border border-red-400/40 bg-red-400/10 px-5 py-4 text-sm text-red-200">{error}</p>
      )}
    </form>
  );
}