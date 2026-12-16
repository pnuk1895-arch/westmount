import PageHero from "@/components/ui/HeroSection/PageHero";
import OurKeyServices from "./section/OurKeyServices/OurKeyServices";
import TechnicalExecution from "./section/TechnicalExecutive/TechnicalExecutive";
import CtaSection from "../homepage/section/CTA/CTA";
import WorkProcess from "./section/Process/Process";

const ServiceHero = {
    title: "Comprehensive Real Estate",

    highlight: "& Infrastructure Solutions",

    description:
        "From residential plot development and land development to property consulting and investment opportunities, we provide value-driven real estate solutions with transparency, professionalism, and a commitment to long-term growth.",

    image: "/images/services/services-hero.webp",

    breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
    ],
}


export default function ServiceMain() {
    return (
        <main>
            <PageHero {...ServiceHero} />
            <OurKeyServices />
            <TechnicalExecution/>
            <WorkProcess/>
            <CtaSection/>
        </main>
    )
}
