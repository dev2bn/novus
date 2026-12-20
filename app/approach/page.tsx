import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { ContactCta } from "@/components/sections/ContactCta";
import { JunctionBlend } from "@/components/animations/JunctionBlend";
import { ApproachPrinciples, ApproachCycle, ApproachSteering } from "@/components/sections/ApproachSections";

const title = "Notre approche.";
const desc = "Une m\u00e9thode claire, valid\u00e9e \u00e0 chaque \u00e9tape, pour que chaque projet fasse ce que vous attendez de lui.";

export const metadata: Metadata = {
  title: "Notre approche",
  description: desc,
};

export default function Page() {
  return (
    <main>
      <JunctionBlend first={0} />
      <PageIntro kicker={"M\u00e9thode"} image="/images/approche-banner.webp" title={title}>
        <p>{desc}</p>
      </PageIntro>
      <ApproachPrinciples />
      <ApproachCycle />
      <ApproachSteering />
      <ContactCta />
    </main>
  );
}