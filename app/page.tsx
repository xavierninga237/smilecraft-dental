import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { Services } from "@/components/home/Services";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Stats } from "@/components/home/Stats";
import { Results } from "@/components/home/Results";
import { Team } from "@/components/home/Team";
import { Testimonials } from "@/components/home/Testimonials";
import { Insurance } from "@/components/home/Insurance";
import { FAQ } from "@/components/home/FAQ";
import { CTA } from "@/components/home/CTA";
import { Contact } from "@/components/home/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Services />
      <WhyChooseUs />
      <Stats />
      <Results />
      <Team />
      <Testimonials />
      <Insurance />
      <FAQ />
      <CTA />
      <Contact />
    </>
  );
}
