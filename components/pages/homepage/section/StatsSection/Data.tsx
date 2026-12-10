import { Building2, LucideIcon, MapPin, ShieldCheck, Smile } from "lucide-react";


export interface StatItemData {
    value: string;
    label: string;
    icon: LucideIcon;
}

export const statsContent = {
    eyebrow: "Westmount in Numbers",
    title: "A Record of Trust & Progress",
};

export const stats: StatItemData[] = [
    { value: "500+", label: "Acres Under Development", icon: MapPin },
    { value: "10+", label: "Planned Projects", icon: Building2 },
    { value: "3,000+", label: "Happy Customers", icon: Smile },
    { value: "100%", label: "Compliance & Transparency", icon: ShieldCheck },
];