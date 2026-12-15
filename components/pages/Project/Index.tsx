"use client"

import PageHero from "@/components/ui/HeroSection/PageHero"
import FeaturedProjectSection from "./sections/FeaturesProjectSection/FeaturesProjectSection";
import AllProjectsSection from "./sections/AllProjects/AllProjects";
import WhyInvestSection from "./sections/WhyInvest/WhyInvest";
import CtaSection from "../homepage/section/CTA/CTA";

export const ProjectHero = {
    eyebrow: "REAL ESTATE PORTFOLIO",

    title: "Our Projects.",

    highlight: "Creating Lasting Value.",

    description:
        "Explore our portfolio of thoughtfully planned developments, where strategic locations, sustainable design and a vision for the future come together to create exceptional spaces.",

    image: "/images/projects/project-hero.webp",

    breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Projects" },
    ],
};

export default function ProjectMain()
{
  return (  
  <main>
    <PageHero {...ProjectHero} />
    <FeaturedProjectSection/>
    <AllProjectsSection/>
    <WhyInvestSection/>
    <CtaSection/>
  </main>
  )
}
