import { CrisisStrip } from "@/components/site/CrisisStrip";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Ticker } from "@/components/site/Ticker";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Counselors } from "@/components/site/Counselors";
import { Tools } from "@/components/site/Tools";
import { DayInRecovery } from "@/components/site/DayInRecovery";
import { Voices } from "@/components/site/Voices";
import { Numbers } from "@/components/site/Numbers";
import { BuiltInIndia } from "@/components/site/BuiltInIndia";
import { Privacy } from "@/components/site/Privacy";
import { Pricing } from "@/components/site/Pricing";
import { FAQ } from "@/components/site/FAQ";
import { FinalCTA } from "@/components/site/FinalCTA";
import { Footer } from "@/components/site/Footer";

export default function Page() {
  return (
    <>
      <CrisisStrip />
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <HowItWorks />
        <Counselors />
        <Tools />
        <DayInRecovery />
        <Voices />
        <Numbers />
        <BuiltInIndia />
        <Privacy />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
