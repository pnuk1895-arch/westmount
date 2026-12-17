import { IconFeatureProps } from "@/components/ui/Career/IconFeatures";
import {
    UsersRound,
    ChartNoAxesCombined,
    Star,
    Leaf,
} from "lucide-react";

export type CareerBenefit = Pick<
    IconFeatureProps,
    "icon" | "title" | "description"
>;

export interface WhyJoinWestmountData {
    eyebrow: string;
    title: string;
    description: string;

    image: {
        src: string;
        alt: string;
    };

    benefits: readonly CareerBenefit[];
}

export const whyJoinWestmountData = {
    eyebrow: "Why Join Westmount",

    title: "A Place to Grow, Build and Make an Impact",

    description:
        "At Westmount, we combine vision, expertise and a people-first culture to create meaningful opportunities and deliver responsible, high-quality developments.",

    image: {
        src: "/images/HomePage/about/about-building.png",
        alt: "Modern corporate workplace surrounded by landscaped greenery",
    },

    benefits: [
        {
            icon: UsersRound,
            title: "Collaborative Culture",
            description:
                "Work alongside passionate and experienced professionals.",
        },
        {
            icon: ChartNoAxesCombined,
            title: "Career Growth",
            description:
                "Build your expertise through continuous learning and professional development.",
        },
        {
            icon: Star,
            title: "Meaningful Work",
            description:
                "Contribute to developments that create lasting value for communities.",
        },
        {
            icon: Leaf,
            title: "Work-Life Balance",
            description:
                "Grow within a supportive and people-focused work environment.",
        },
    ],
} satisfies WhyJoinWestmountData;