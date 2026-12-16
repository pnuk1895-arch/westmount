import { FileText, Layers, Link2, Lock, LucideIcon, RefreshCw, Target, Users } from "lucide-react";


export interface PolicySectionData {
    title: string;
    description: string;
    icon: LucideIcon;
    points: readonly string[];
}

export const detailsContent = {
    eyebrow: "The Details",
    title: "Our Privacy Policy In Detail.",
};

export const policySections: readonly PolicySectionData[] = [
    {
        title: "Information We Collect",
        description: "The types of personal information we may collect from you.",
        icon: FileText,
        points: [
            "Contact details such as your name, phone number and email address.",
            "Enquiry details you share through our forms or by phone.",
            "Basic technical information, such as browser type, collected when you visit our website.",
        ],
    },
    {
        title: "How We Use Your Information",
        description: "How your information helps us provide and improve our services.",
        icon: Layers,
        points: [
            "To respond to your enquiries and provide the information you ask for.",
            "To share updates about our developments and services.",
            "To improve our website, services and customer experience.",
        ],
    },
    {
        title: "Information Sharing",
        description: "When and with whom we may share your information.",
        icon: Users,
        points: [
            "We do not sell your personal information.",
            "We may share it with trusted partners who help us serve you, under confidentiality obligations.",
            "We may disclose it where required by law.",
        ],
    },
    {
        title: "Data Security",
        description: "The measures we take to protect your information.",
        icon: Lock,
        points: [
            "We use appropriate technical and organisational measures to protect your information.",
            "Access to personal information is limited to authorised team members.",
            "No method of transmission is completely secure, so we cannot guarantee absolute security.",
        ],
    },
    {
        title: "Your Rights",
        description: "Your choices and control over your personal information.",
        icon: Target,
        points: [
            "You may ask to access the personal information we hold about you.",
            "You may ask us to correct or update it.",
            "You may ask us to delete it by contacting us at any time.",
        ],
    },
    {
        title: "Third-Party Links",
        description: "Links to external websites and their privacy practices.",
        icon: Link2,
        points: [
            "Our website may link to external websites.",
            "We do not control their content or privacy practices.",
            "We encourage you to read their privacy policies.",
        ],
    },
    {
        title: "Updates To This Policy",
        description: "How and when we may update this Privacy Policy.",
        icon: RefreshCw,
        points: [
            "We may update this policy from time to time.",
            "Changes are posted on this page with a revised date.",
            "Continued use of our website means you accept the updated policy.",
        ],
    },
];
