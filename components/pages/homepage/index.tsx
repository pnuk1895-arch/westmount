import AboutSection from "./sections/About/About";
import ChairmanSection from "./sections/Chairman/ChairmanMessage";
import CtaSection from "./sections/CTA/CTA";
import Features from "./sections/Feature/Features";
import HeroSection from "./sections/HeroSection/HeroSection";
import OurCommitment from "./sections/OurCommitments/OurCommitments";
import ProjectsSection from "./sections/OurOffering/Projects";
import CoreValuesSection from "./sections/OurValueSection/OurValueSection";
import VisionMissionSection from "./sections/VisionMissionSection/VisionMissionSection";
import WhyChooseSection from "./sections/WhyChooseUs/WhyChooseUs";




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
          <OurCommitment />
          <CtaSection />
        </main>
    </>

  )
}
