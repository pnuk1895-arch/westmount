
import {
    ClipboardCheck,
    ShieldCheck,
    FileLock2,
    type LucideIcon,
} from "lucide-react";

export interface TermItem {
    id: string;
    title: string;
    description: string;
    icon: LucideIcon;
}

export interface TermsData {
    title: string;
    subtitle: string;
    description: string;
    items: TermItem[];
}

export const termsData: TermsData = {
    title: "Standard Terms of Engagement",

    subtitle: "Website usage & professional services",

    description:
        "Welcome to Westmount Land Developers. These terms govern the use of our website, project information and land development services.",

    items: [
        {
            id: "scope-of-services",
            title: "Scope of Services",
            description:
                "Project information, development plans and property-related guidance are subject to applicable approvals and site conditions.",
            icon: ClipboardCheck,
        },
        {
            id: "limitation-of-liability",
            title: "Limitation of Liability",
            description:
                "Project timelines and specifications may be affected by regulatory approvals, third-party dependencies and circumstances beyond our reasonable control.",
            icon: ShieldCheck,
        },
        {
            id: "intellectual-property",
            title: "Intellectual Property",
            description:
                "Website content, architectural designs, project visuals and brand assets are protected by applicable intellectual property rights.",
            icon: FileLock2,
        },
    ],
};
