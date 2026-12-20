import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { ContactCta } from "@/components/sections/ContactCta";
import { DigiSystem } from "@/components/sections/DigiSystem";
import { DigiMethod } from "@/components/sections/DigiService";
import { DigiContrast } from "@/components/sections/DigiContrast";
import { DigiWhy } from "@/components/sections/DigiWhy";
import { JunctionBlend } from "@/components/animations/JunctionBlend";

const title = "Digitalisation des entreprises.";
const desc = "Nous accompagnons les entreprises dans leur passage au num\u00e9rique : outils, process et organisation, pour gagner du temps et gagner en clart\u00e9.";

export const metadata: Metadata = {
  title: "Digitalisation des entreprises",
  description: desc,
};

export default function Page() {
  return (
    <main>
      <JunctionBlend first={0} />
      <PageIntro kicker="Solutions" image="/images/digi-banner.webp" title={title}>
        <p>{desc}</p>
      </PageIntro>
      <DigiSystem />
      <DigiContrast />
      <DigiMethod />
      <DigiWhy />
      <ContactCta />
    </main>
  );
}