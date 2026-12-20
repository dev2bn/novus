import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { ContactCta } from "@/components/sections/ContactCta";
import { DevTypes } from "@/components/sections/DevTypes";
import { DevProjects } from "@/components/sections/DevProjects";
import { JunctionBlend } from "@/components/animations/JunctionBlend";

const title = "D\u00e9veloppement de logiciels et d\u2019applications.";
const desc = "Des logiciels web et mobiles sur mesure, pens\u00e9s pour durer.";

export const metadata: Metadata = {
  title: "D\u00e9veloppement de logiciels et d\u2019applications",
  description: desc,
};

export default function Page() {
  return (
    <main>
      <JunctionBlend first={0} />
      <PageIntro kicker="Solutions" image="/images/dev-banner.webp" title={title}>
        <p>{desc}</p>
      </PageIntro>
      <DevTypes />
      <DevProjects />
      <ContactCta />
    </main>
  );
}