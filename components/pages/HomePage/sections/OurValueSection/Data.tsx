import {
    ShieldCheck,
    Eye,
    Users,
    Award,
    Lightbulb,
    Briefcase,
    Handshake,
    Sprout,
    type LucideIcon,
} from "lucide-react";

export interface CoreValue {
    title: string;
    description: string;
    icon: LucideIcon;
}

export const coreValuesContent = {
    eyebrow: "Our Core Values",
    title: "The Principles That Define Us",
    description:
        "At WESTMOUNT REALTECH INFRA PVT. LTD., our core values are the foundation of everything we do. They guide our decisions, shape our business practices, and define our commitment towards customers, partners, and stakeholders.",
};

export const coreValues: readonly CoreValue[] = [
    {
        title: "Trust & Integrity",
        description:
            "We believe trust is the foundation of every successful relationship. We follow honest, ethical, and transparent business practices.",
        icon: ShieldCheck,
    },
    {
        title: "Transparency",
        description:
            "We believe in clear communication, responsible commitments, and maintaining transparency in every business interaction.",
        icon: Eye,
    },
    {
        title: "Customer Commitment",
        description:
            "Our customers are at the heart of our business. We focus on understanding their needs and delivering solutions that create meaningful value.",
        icon: Users,
    },
    {
        title: "Quality & Excellence",
        description:
            "We strive for high standards in planning, development, execution, and customer service.",
        icon: Award,
    },
    {
        title: "Innovation & Growth",
        description:
            "We continuously explore new ideas, emerging opportunities, and modern approaches to create better real estate solutions.",
        icon: Lightbulb,
    },
    {
        title: "Professionalism",
        description:
            "We believe in discipline, accountability, teamwork, and maintaining professional standards in every aspect of our business.",
        icon: Briefcase,
    },
    {
        title: "Long-Term Relationships",
        description:
            "We focus on building lasting relationships with customers, investors, associates, and business partners through reliability and mutual respect.",
        icon: Handshake,
    },
    {
        title: "Responsible Development",
        description:
            "We believe in responsible and planned development that considers long-term value, infrastructure, and the needs of future generations.",
        icon: Sprout,
    },
];