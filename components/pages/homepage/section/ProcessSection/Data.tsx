import { LayoutGrid, LucideIcon, MapPin, Settings, Users } from "lucide-react";




export interface ProcessStepData {
    title: string;
    description: string;
    icon: LucideIcon;
}
export interface ProjectItem {
    title: string;
    description: string;
    href: string;
    image: string;
    icon: LucideIcon;
}

export const processContent = {
    eyebrow: "Our Process",
    title: "From Land to Lasting Communities",
};

export const processSteps: ProcessStepData[] = [
    {
        title: "Identify",
        description: "Evaluate high-potential locations with strong growth prospects.",
        icon: MapPin,
    },
    {
        title: "Plan",
        description: "Design well-structured, sustainable, and market-ready layouts.",
        icon: LayoutGrid,
    },
    {
        title: "Develop",
        description: "Create quality infrastructure and amenity-rich spaces with precision.",
        icon: Settings,
    },
    {
        title: "Deliver",
        description: "Provide long-term value to customers, investors, and communities.",
        icon: Users,
    },
];