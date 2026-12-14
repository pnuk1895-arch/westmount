import PageHero from "@/components/ui/HeroSection/PageHero";
import AboutSection from "../homepage/section/About/About";
import CoreValuesSection from "../homepage/section/OurValueSection/OurValueSection";
import VisionMissionSection from "../homepage/section/VisionMissionSection/VisionMissionSection";
import CtaSection from "../homepage/section/CTA/CTA";
import WhyChooseSection from "../homepage/section/WhyChooseUs/WhyChooseUs";
import ProjectsSection from "../homepage/section/OurOffering/Projects";
import OurCommitment from "../homepage/section/OurCommitments/OurCommitments";

export const AboutHero = {
    eyebrow: "About",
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
