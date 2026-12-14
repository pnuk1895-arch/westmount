import { Landmark, LucideIcon, Mail, Phone } from "lucide-react";

export interface FooterLink {
    label: string;
    href: string;
}

export interface ContactItem {
    icon: LucideIcon;
    text: string;
    href?: string;
}


export const footerContent = {
    logo: "/images/logo/logo_symbol.png",
    about:
        "A real estate and infrastructure development company committed to quality spaces, lasting relationships, and value-driven property solutions.",
    quickLinks: [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/About" },
        { label: "Projects", href: "/projects" },
    ] satisfies FooterLink[],
    companyLinks: [
        { label: "Vision & Mission", href: "/vision-mission" },
        { label: "Core Values", href: "/core-values" },
        { label: "Contact", href: "/contact" },
    ] satisfies FooterLink[],
    contacts: [
        {
            icon: Landmark,
            text: "Westmount Land Developers, Bengaluru, Karnataka, India",
        },
        {
            icon: Mail,
            text: "info@westmountlanddevelopers.com",
            href: "mailto:info@westmountlanddevelopers.com",
        },
        { icon: Phone, text: "+91 98765 43210", href: "tel:+919876543210" },
    ] satisfies ContactItem[],
    legalLinks: [
        { label: "Privacy Policy", href: "/Privacy-Policy" },
        { label: "Terms of Use", href: "/Terms-And-Conditions" },
    ] satisfies FooterLink[],
};
