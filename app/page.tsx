import { JunctionBlend } from "@/components/animations/JunctionBlend";
import { MvetProduct } from "@/components/sections/MvetProduct";
import { SaasIntro } from "@/components/sections/SaasIntro";
import { Portfolio } from "@/components/sections/Portfolio";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { Domains } from "@/components/sections/Domains";
import { Vision } from "@/components/sections/Vision";
import { ContactCta } from "@/components/sections/ContactCta";

export default function Home() {
  return (
    <main>
      <Hero />
      <Intro />
      <WhyChoose />
      <Domains />
      <Portfolio />
      <div aria-hidden="true" data-fade="fade-to-mvet" className="pointer-events-none relative z-[1] -mt-48 h-48 md:-mt-72 md:h-72" style={{ background: "linear-gradient(to bottom, rgba(14,20,17,0) 0%, rgba(14,20,17,0.013) 7%, rgba(14,20,17,0.049) 14%, rgba(14,20,17,0.104) 21%, rgba(14,20,17,0.175) 29%, rgba(14,20,17,0.259) 36%, rgba(14,20,17,0.352) 43%, rgba(14,20,17,0.45) 50%, rgba(14,20,17,0.55) 57%, rgba(14,20,17,0.648) 64%, rgba(14,20,17,0.741) 71%, rgba(14,20,17,0.825) 79%, rgba(14,20,17,0.896) 86%, rgba(14,20,17,0.951) 93%, rgba(14,20,17,1) 100%)" }} />
      <SaasIntro />
      <MvetProduct />
      <JunctionBlend />
      <Vision />
      <ContactCta />
    </main>
  );
}
