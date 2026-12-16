import PageHero from "@/components/ui/HeroSection/PageHero";
import ContactSection from "./sections/ContactSection/ContactSection";
import EnquiryStepsSection from "./sections/EnquiryStepsSection/EnquiryStepsSection";
import { Metadata } from "next";
import CtaSection from "../HomePage/sections/CTA/CTA";



export interface BreadcrumbItem {
  label: string;
  href?: string;
}

/* Hero (props for the reusable PageHero) */

export const contactHero = {
  title: "We'd Love To Hear",
  highlight: "From You.",
  description:
    "Whether you are looking for a residential plot, a planned land development or an investment opportunity, our team is ready to guide you at every step.",
  image: "/images/",
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Contact" },
  ] satisfies BreadcrumbItem[],
};

export const metadata: Metadata = {
    title: "Contact Us",
    description:
        "Get in touch with Westmount Land Developers for residential plots, land development and investment opportunities.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHero {...contactHero} />
      <ContactSection />
      <EnquiryStepsSection />
      <CtaSection/>
    </main>
  )
}
