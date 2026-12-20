import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { legal } from "@/lib/content/legal";

export const metadata: Metadata = { title: "Mentions légales" };

export default function Page() {
  return (
    <main>
      <PageIntro kicker="Légal" title="Mentions légales">
        <p>Informations sur l’éditeur du site.</p>
      </PageIntro>
      <section data-theme="light" className="bg-paper px-6 py-24 text-ink md:px-12">
        <div className="mx-auto max-w-2xl space-y-4 leading-relaxed">
          <h2 className="font-display text-2xl font-semibold">Éditeur</h2>
          <p>{legal.company}, {legal.form}<br />{legal.address}<br />{legal.registration}<br />{legal.email}</p>
          <p>Directeur de la publication : {legal.director}</p>
          <h2 className="font-display pt-8 text-2xl font-semibold">Hébergement</h2>
          <p>{legal.host}</p>
          <h2 className="font-display pt-8 text-2xl font-semibold">Propriété intellectuelle</h2>
          <p>Les contenus de ce site ne peuvent être reproduits sans autorisation préalable.</p>
        </div>
      </section>
    </main>
  );
}