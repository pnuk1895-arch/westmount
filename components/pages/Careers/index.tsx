import PageHero from "@/components/ui/HeroSection/PageHero";
import WhyJoinWestmount from "./section/WhyJoinWestmount/WhyJoinWestmount";
import CtaSection from "../HomePage/sections/CTA/CTA";
import JoinOurTeam from "./section/JoinOurTeam/JoinOurTeam";


export const CareerHero = {
    eyebrow: "Careers at Westmount",

    title: "Build Your Future With",

    highlight: "Westmount",

    description:
        "Be part of a forward-thinking team committed to creating lasting value through real estate, responsible land development, and modern infrastructure. Grow your career while helping shape the communities of tomorrow.",

    imageAlt:
        "Modern corporate workplace representing growth and professional opportunities at Westmount",

    primaryButton: {
        label: "Explore Opportunities",
        href: "#career-opportunities",
    },

    secondaryButton: {
        label: "Apply Now",
        href: "#job-application",
    },
};


export default function CareerMain() {
    return (
        <main>
            <PageHero {...CareerHero} />
            <WhyJoinWestmount/>
            <JoinOurTeam/>
            <CtaSection/>
        </main>
    )
}
