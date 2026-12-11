import { LucideIcon, MapPin, MessageSquare, Phone } from "lucide-react";


export interface StepItem {
    title: string;
    description: string;
    icon: LucideIcon;
}

export const stepsContent = {
    eyebrow: "How It Works",
    title: "What Happens After You Enquire",
    description: "A simple, transparent process from your first message to your site visit.",
};

export const steps: readonly StepItem[] = [
    {
        title: "Share Your Requirement",
        description: "Tell us what you are looking for through the form, a call or an email.",
        icon: MessageSquare,
    },
    {
        title: "Speak With Our Team",
        description: "A member of our team contacts you to understand your needs and answer your questions.",
        icon: Phone,
    },
    {
        title: "Visit And Decide",
        description: "Visit the development, review the details and decide with complete clarity.",
        icon: MapPin,
    },
];