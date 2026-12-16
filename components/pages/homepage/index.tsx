
import Features from "./section/Feature/Features";
import HeroSection from "./section/HeroSection/HeroSection";
import AboutSection from "./section/About/About";
import ProjectsSection from "./section/OurOffering/Projects";
import CtaSection from "./section/CTA/CTA";
import ChairmanSection from "./section/Chairman/ChairmanMessage";
import VisionMissionSection from "./section/VisionMissionSection/VisionMissionSection";
import CoreValuesSection from "./section/OurValueSection/OurValueSection";
import WhyChooseSection from "./section/WhyChooseUs/WhyChooseUs";
import OurCommitment from "./section/OurCommitments/OurCommitments";



export default function Home() {
  return (
    <>
        <main className="relative isolate bg-brand-forest-dark">
          <HeroSection />
          <Features />
          <AboutSection />
          <ProjectsSection/>
          <VisionMissionSection/>
          <CoreValuesSection/>
          <WhyChooseSection/>
          <ChairmanSection/>
          <OurCommitment/>
          <CtaSection/>
        </main>
    </>

  )
}
