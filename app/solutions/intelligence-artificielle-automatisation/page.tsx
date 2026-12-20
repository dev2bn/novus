import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { ContactCta } from "@/components/sections/ContactCta";
import { JunctionBlend } from "@/components/animations/JunctionBlend";
import { AgentScene } from "@/components/sections/AgentSections";
import { AgentNtoma } from "@/components/sections/AgentIntro";
import { AgentProcess } from "@/components/sections/AgentProcess";
import { AgentDefinition } from "@/components/sections/AgentExplainer";

const desc = "Nous concevons des agents IA sur mesure, qui automatisent les t\u00e2ches de votre quotidien.";

export const metadata: Metadata = {
  title: "Intelligence artificielle et automatisation",
  description: desc,
};

export default function Page() {
  return (
    <main>
      <JunctionBlend first={0} />
      <PageIntro kicker="Solutions" image="/images/ia-banner.webp" title="Intelligence artificielle et automatisation.">
        <p>{desc}</p>
      </PageIntro>
      <AgentDefinition />
      <AgentScene />
      <AgentNtoma />
      <AgentProcess />
      <ContactCta />
    </main>
  );
}