import { main } from "motion/react-client";
import OverviewSection from "./section/OverviewSection/OverViewSection";
import PolicyDetailsSection from "./section/PrivacyDetails/PrivacyDetails";
import PageHero from "@/components/ui/HeroSection/PageHero";




export const PrivacyHero = {
    eyebrow: "PRIVACY POLICY",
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
