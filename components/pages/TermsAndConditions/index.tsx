import PageHero from "@/components/ui/HeroSection/PageHero";

export const TermsData = {
    eyebrow: "TERMS & CONDITIONS",
    title: "Clarity in Every",
    highlight: "Commitment.",
    description:
        "Review the terms and conditions governing the use of our website, access to information, and engagement with our real estate services.",
    breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
}

export default function TermsMain() {
    return (
        <main>
            <PageHero {...TermsData}/>

        </main>
    )
}
