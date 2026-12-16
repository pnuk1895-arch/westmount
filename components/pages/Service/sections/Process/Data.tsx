import { ProcessCardProps } from "./Process";

export interface WorkProcessContent {
    id: string;
    eyebrow: string;
    title: string;
    steps: readonly Omit<ProcessCardProps, "index" | "className">[];
}

export const workProcessData = {
    id: "our-work-process",
    eyebrow: "Our Work Process",
    title: "A Simple & Transparent Process",
    steps: [
        {
            title: "Understand Your Needs",
            description: "Understand your goals, budget, and property preferences.",
        },
        {
            title: "Identify Opportunities",
            description: "Shortlist suitable locations and real estate projects.",
        },
        {
            title: "Plan & Execute",
            description: "Coordinate planning, development, and property transaction processes.",
        },
        {
            title: "Deliver Lasting Value",
            description: "Focus on transparent service and outcomes aligned with your long-term goals.",
        },
    ],
} satisfies WorkProcessContent;
