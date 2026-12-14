import Header from "@/app/layout/components/Header";
import Features from "./section/Feature/Features";
import HeroSection from "./section/HeroSection/HeroSection";
import AboutSection from "./section/About/About";
import Footer from "@/app/layout/components/Footer";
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
      <div className="relative isolate bg-brand-forest-dark">
        <Header />
        <main>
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
        <Footer/>
      </div>

    </>

  )
}
