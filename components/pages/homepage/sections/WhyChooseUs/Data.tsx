import {
    ShieldCheck,
    MapPin,
    Users,
    ClipboardCheck,
    Telescope,
    type LucideIcon,
} from "lucide-react";

export interface WhyChoosePoint {
    title: string;
    description: string;
    icon: LucideIcon;
}

export const whyChooseContent = {
    eyebrow: "Our Strengths",
    title: "Why Choose Us?",
};

export const whyChoosePoints: readonly WhyChoosePoint[] = [
    {
        title: "Trust & Transparency",
        description: "We believe in clear communication and transparent business practices.",
        icon: ShieldCheck,
    },
    {
        title: "Strategic Locations",
        description: "We focus on locations with potential for future development and connectivity.",
        icon: MapPin,
    },
    {
        title: "Customer Commitment",
        description: "Customer satisfaction and long-term relationships are at the heart of our business.",
        icon: Users,
    },
    {
        title: "Professional Approach",
        description: "We emphasize systematic planning, responsible execution, and professional service.",
        icon: ClipboardCheck,
    },
    {
        title: "Future-Oriented Vision",
        description: "We aim to create opportunities that deliver lasting value.",
        icon: Telescope,
    },
];