
import {
    MapPin,
    Layers,
    Leaf,
    Building2,
    type LucideIcon,
} from "lucide-react";

export interface InvestFeature {
    id: string;
    title: string;
    subtitle: string;
    icon: LucideIcon;
}

export interface WhyInvestData {
    eyebrow: string;
    title: string;
    highlight: string;
    features: readonly InvestFeature[];
}

export const whyInvestData: WhyInvestData = {
    eyebrow: "Why Invest With Westmount",

    title: "Built on",

    highlight: "Trust & Execution",

    features: [
        {
            id: "prime-locations",
            title: "Prime",
            subtitle: "Locations",
            icon: MapPin,
        },
        {
            id: "thoughtful-planning",
            title: "Thoughtful",
            subtitle: "Planning",
            icon: Layers,
        },
        {
            id: "sustainable-development",
            title: "Sustainable",
            subtitle: "Development",
            icon: Leaf,
        },
        {
            id: "long-term-value",
            title: "Long-Term",
            subtitle: "Value",
            icon: Building2,
        },
    ],
};
