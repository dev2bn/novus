import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { legal } from "@/lib/content/legal";

export const metadata: Metadata = { title: "Politique de confidentialité" };

const sections = [
  ["Responsable du traitement", `${legal.company}, ${legal.address}.`],
  ["Données collectées", "Via le formulaire de contact : nom, e-mail, entreprise (facultatif) et message. L’adresse IP est utilisée temporairement pour limiter le spam."],
  ["Finalité", "Répondre à votre demande, sur la base de votre consentement."],
  ["Destinataires", "Notre équipe et nos prestataires techniques (hébergement, envoi d’e-mails via Resend), qui peuvent traiter les données hors de votre pays."],
  ["Conservation", legal.retention],
  ["Vos droits", `Accès, rectification, suppression, opposition et retrait du consentement : écrivez à ${legal.email}.`],
];

export default function Page() {
  return (
    <main>
      <PageIntro kicker="Légal" title="Politique de confidentialité">
        <p>Comment nous traitons vos données.</p>
      </PageIntro>
      <section data-theme="light" className="bg-paper px-6 py-24 text-ink md:px-12">
        <div className="mx-auto max-w-2xl space-y-10 leading-relaxed">
          {sections.map(([title, text]) => (
            <div key={title}>
              <h2 className="font-display text-2xl font-semibold">{title}</h2>
              <p className="mt-3">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}