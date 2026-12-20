import { NextResponse } from "next/server";

const TO = ["contact@novus-wd.tech", "ebanethp@gmail.com"];
const FROM = process.env.CONTACT_FROM || "Novus <contact@novus-wd.tech>";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Requ\u00eate invalide." }, { status: 400 });
  }

  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const company = clean(body.company, 160);
  const role = clean(body.role, 120);
  const email = clean(body.email, 160);
  const phone = clean(body.phone, 60);
  const location = clean(body.location, 120);
  const message = clean(body.message, 5000);
  const deadline = clean(body.deadline, 80);
  const budget = body.budgetTbd === true ? "\u00c0 d\u00e9finir avec Novus" : clean(body.budget, 120);
  const mode = clean(body.mode, 40);
  const date = clean(body.date, 20);
  const slot = clean(body.slot, 40);
  const services = Array.isArray(body.services) ? body.services.map((s) => clean(s, 80)).filter(Boolean).slice(0, 6) : [];

  if (!name || !company || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 20) {
    return NextResponse.json({ error: "Merci de renseigner votre nom, votre entreprise, un e-mail valide et une description de votre projet." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("RESEND_API_KEY manquante");
    return NextResponse.json({ error: "Envoi indisponible pour le moment. \u00c9crivez-nous \u00e0 contact@novus-wd.tech." }, { status: 500 });
  }

  const rows: [string, string][] = [
    ["Nom", name],
    ["Entreprise", company],
    ["Fonction", role],
    ["E-mail", email],
    ["T\u00e9l\u00e9phone", phone],
    ["Ville / pays", location],
    ["Services", services.join(", ")],
    ["\u00c9ch\u00e9ance", deadline],
    ["Budget pr\u00e9vu", budget],
    ["Entrevue", [mode, date, slot].filter(Boolean).join(" \u00b7 ")],
  ];
  const shown = rows.filter(([, v]) => v);

  const text = shown.map(([k, v]) => k + " : " + v).join("\n") + "\n\nProjet :\n" + message;
  const html =
    '<div style="font-family:Arial,sans-serif;color:#111;max-width:640px">' +
    '<h2 style="margin:0 0 16px">Nouvelle demande de projet</h2>' +
    '<table style="border-collapse:collapse;width:100%">' +
    shown.map(([k, v]) => '<tr><td style="padding:8px 12px 8px 0;color:#666;vertical-align:top;white-space:nowrap">' + esc(k) + '</td><td style="padding:8px 0;border-bottom:1px solid #eee">' + esc(v) + "</td></tr>").join("") +
    "</table>" +
    '<h3 style="margin:24px 0 8px">Projet</h3>' +
    '<p style="white-space:pre-wrap;line-height:1.6;margin:0">' + esc(message) + "</p></div>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: FROM,
      to: TO,
      reply_to: email,
      subject: "Nouveau projet - " + company + " (" + name + ")",
      html,
      text,
    }),
  });

  if (!res.ok) {
    console.error("Resend :", res.status, await res.text());
    return NextResponse.json({ error: "L\u2019envoi a \u00e9chou\u00e9. R\u00e9essayez, ou \u00e9crivez-nous \u00e0 contact@novus-wd.tech." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}