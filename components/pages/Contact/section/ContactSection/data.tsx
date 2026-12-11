import { Clock, LucideIcon, Mail, MapPin, Phone } from "lucide-react";



export interface ContactItemData {
    icon: LucideIcon;
    label: string;
    value: string;
    href?: string;
}


export const contactDetailsContent = {
    title: "Contact Details",
};

export const contactItems: readonly ContactItemData[] = [
    {
        icon: Phone,
        label: "Call Us",
        value: "+91 98765 43210",
        href: "tel:+919876543210",
    },
    {
        icon: Mail,
        label: "Email Us",
        value: "info@westmountlanddevelopers.com",
        href: "mailto:info@westmountlanddevelopers.com",
    },
    {
        icon: MapPin,
        label: "Visit Us",
        value: "Westmount Land Developers, Bengaluru, Karnataka, India",
    },
    {
        icon: Clock,
        label: "Office Hours",
        // Replace with your real office hours
        value: "Monday – Saturday, [YOUR OFFICE HOURS]",
    },
];

export const mapContent = {
    href: "https://www.google.com/maps/search/?api=1&query=Westmount+Land+Developers+Bengaluru",
    label: "Get Directions",
};




export const enquiryContent = {
    title: "Send Us An Enquiry",
    description: "Share a few details and our team will get back to you.",
    consent: "I agree to be contacted by Westmount Land Developers about my enquiry.",
    note: "Your details are kept private and used only to respond to your enquiry.",
    submitLabel: "Send Enquiry",
};

export const interestOptions = [
    "Residential Plots",
    "Land Development",
    "Investment Opportunities",
    "Something Else",
] as const;