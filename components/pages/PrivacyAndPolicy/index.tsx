import { main } from "motion/react-client";
import OverviewSection from "./section/OverviewSection/OverViewSection";
import PolicyDetailsSection from "./section/PrivacyDetails/PrivacyDetails";
import PageHero from "@/components/ui/HeroSection/PageHero";


export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export const PrivacyHero = {
  eyebrow: "Legal",
  title: "Privacy policy",
  
  description:
    "How we collect, use and protect your information",
  image: "/images/",
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "privacy policy" },
  ] satisfies BreadcrumbItem[],
};


export default function PrivacyAndPolicySection() {
    return (
        <main>
            <PageHero {...PrivacyHero} />
            <OverviewSection/>
            <PolicyDetailsSection/>
        </main>
    )
}
