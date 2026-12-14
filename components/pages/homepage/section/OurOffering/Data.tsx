import { Home, Layers, LucideIcon, TrendingUp } from "lucide-react";

export interface ProjectItem {
    title: string;
    description: string;
    href: string;
    image: string;
    icon: LucideIcon;
}


export const projectsContent = {
    eyebrow: "Our Projects",
    title: "Featured Developments",
    description:
        "Well-planned, thoughtfully developed projects that create value for living, investment, and long-term growth.",
};

export const projects: ProjectItem[] = [
    {
        title: "Residential Plots",
        description: "Well-planned, legally secure plots for modern living and long-term value.",
        href: "/projects#residential-plots",
        image: "/images/HomePage/Projects/residential-plots.png",
        icon: Home,
    },
    {
        title: "Land Development",
        description: "Thoughtfully designed layouts with essential infrastructure and amenities.",
        href: "/projects#land-development",
        image: "/images/HomePage/Projects/land-development.png",
        icon: Layers,
    },
    {
        title: "Investment Opportunities",
        description: "Reliable and value-driven real estate opportunities for individuals and institutions.",
        href: "/projects#investment-opportunities",
        image: "/images/HomePage/Projects/investment-opportunities.png",
        icon: TrendingUp,
    },
];
