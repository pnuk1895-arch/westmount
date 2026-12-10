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
        image: "/images/home/residential-plots.jpg",
        icon: Home,
    },
    {
        title: "Land Development",
        description: "Thoughtfully designed layouts with essential infrastructure and amenities.",
        href: "/projects#land-development",
        image: "/images/home/land-development.jpg",
        icon: Layers,
    },
    {
        title: "Investment Opportunities",
        description: "Reliable and value-driven real estate opportunities for individuals and institutions.",
        href: "/projects#investment-opportunities",
        image: "/images/home/investment.jpg",
        icon: TrendingUp,
    },
];
