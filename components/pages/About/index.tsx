import PageHero from "@/components/ui/HeroSection/PageHero";
import AboutSection from "../HomePage/sections/About/About";
import VisionMissionSection from "../HomePage/sections/VisionMissionSection/VisionMissionSection";
import CoreValuesSection from "../HomePage/sections/OurValueSection/OurValueSection";
import ProjectsSection from "../HomePage/sections/OurOffering/Projects";
import WhyChooseSection from "../HomePage/sections/WhyChooseUs/WhyChooseUs";
import OurCommitment from "../HomePage/sections/OurCommitments/OurCommitments";
import CtaSection from "../HomePage/sections/CTA/CTA";

export const AboutHero = {
    title: "Building Trust.",
    highlight: "Shaping the Future.",
    description:
        "We are a real estate and infrastructure development company committed to creating quality spaces, building lasting relationships, and delivering value-driven property solutions.",
    breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "About", href: "/About" },
    ],
}

export default function AboutMain() {
    return (
        <main >
            <PageHero {...AboutHero} />
            <AboutSection/>
            <VisionMissionSection/>
            <CoreValuesSection/>
            <ProjectsSection/>
            <WhyChooseSection/>
            <OurCommitment/>
            <CtaSection/>
        </main>
    )
}
