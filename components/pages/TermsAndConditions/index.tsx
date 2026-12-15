import PageHero from "@/components/ui/HeroSection/PageHero";
import TermsSection from "./sections/TermsSection/TermsSection";
import CtaSection from "../homepage/section/CTA/CTA";

export const TermsData = {
    eyebrow: "TERMS & CONDITIONS",
    title: "Clarity in Every",
    highlight: "Commitment.",
    description:
        "Review the terms and conditions governing the use of our website, access to information, and engagement with our real estate services.",
    breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Terms & Conditions", href: "/Terms-And-Conditions" },
    ],
}

export default function TermsMain() {
    return (
        <main>
            <PageHero {...TermsData}/>
            <TermsSection/>
            <CtaSection/>
        </main>
    )
}
