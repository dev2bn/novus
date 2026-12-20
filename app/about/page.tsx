import type { Metadata } from "next";
import { PageIntro } from "@/components/sections/PageIntro";
import { ContactCta } from "@/components/sections/ContactCta";
import { AboutOrigin } from "@/components/sections/AboutOrigin";
import { AboutValues } from "@/components/sections/AboutValues";
import { AboutPillars } from "@/components/sections/AboutPillars";
import { JunctionBlend } from "@/components/animations/JunctionBlend";

export const metadata: Metadata = {
  title: "\u00c0 propos",
  description:
    "D\u00e9couvrez l\u2019origine, la vision, la mission et les valeurs de Novus, soci\u00e9t\u00e9 num\u00e9rique gabonaise.",
};

export default function AboutPage() {
  return (
    <main>
      <JunctionBlend first={0} />
      <PageIntro kicker={"\u00c0 propos"} image="/images/about-banner.webp" title={"Des solutions num\u00e9riques con\u00e7ues au Gabon."}>
        <p>{"Novus con\u00e7oit, d\u00e9veloppe et d\u00e9ploie des solutions num\u00e9riques, logicielles et intelligentes pour des besoins r\u00e9els."}</p>
      </PageIntro>
      <AboutOrigin />
      <AboutPillars />
      <AboutValues />
      <ContactCta />
    </main>
  );
}