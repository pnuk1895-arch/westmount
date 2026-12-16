import { main } from "motion/react-client";
import OverviewSection from "./sections/OverviewSection/OverViewSection";
import PolicyDetailsSection from "./sections/PrivacyDetails/PrivacyDetails";
import PageHero from "@/components/ui/HeroSection/PageHero";




export const PrivacyHero = {
    title: "Your Privacy.",
    highlight: "Our Responsibility.",
    description:
        "Understand how we collect, use, manage, and protect your personal information when you interact with our website and real estate services.",
    breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Privacy Policy", href: "/Privacy-Policy" },
    ],
  }


export default function PrivacyAndPolicySection() {
    return (
        <main>
            <PageHero {...PrivacyHero} />
            <OverviewSection/>
            <PolicyDetailsSection/>
        </main>
    )
}
