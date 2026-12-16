import { LucideIcon, Settings, ShieldCheck, SlidersHorizontal, User } from "lucide-react";

export interface OverviewCardData {
    title: string;
    description: string;
    icon: LucideIcon;
}

export const overviewContent = {
    eyebrow: "Overview",
    title: "Your Privacy Matters To Us.",
    description:
        "This Privacy Policy explains what information we collect, how we use it, how we keep it secure and the choices you have when you interact with Westmount Land Developers.",
};

export const overviewCards: readonly OverviewCardData[] = [
    {
        title: "Information We Collect",
        description: "Details you share with us, such as name, contact and enquiry information.",
        icon: User,
    },
    {
        title: "How We Use It",
        description: "To respond to enquiries, share updates and improve our services.",
        icon: Settings,
    },
    {
        title: "Data Security",
        description: "We use appropriate measures to keep your information safe.",
        icon: ShieldCheck,
    },
    {
        title: "Your Choices",
        description: "You can access, update or request deletion of your information anytime.",
        icon: SlidersHorizontal,
    },
];