import { ServiceCardProps } from "@/components/ui/Services/ServicesCard";


export interface KeyServicesData {
    id: string;
    eyebrow: string;
    title: string;
    description: string;
    services: readonly Omit<ServiceCardProps, "index" | "className">[];
}

// Replace image paths and enquiry destination with your actual project assets/routes.
export const ourKeyServicesData = {
    id: "our-key-services",
    eyebrow: "Our Service Offerings",
    title: "Our Key Services",
    description: "A wide range of real estate and infrastructure services designed to meet the needs of homebuyers, investors, and business partners.",
    services: [
        {
            title: "Residential Plot Development",
            description: "Development of thoughtfully planned residential plots with a focus on infrastructure, connectivity, and future growth potential.",
            image: "/images/HomePage/Projects/investment-opportunities.png",
            href: "/contact",
        },
        {
            title: "Land Development",
            description: "Identification, planning, and development of land to create valuable real estate opportunities.",
            image: "/images/HomePage/Projects/investment-opportunities.png",
            href: "/contact",
        },
        {
            title: "Real Estate Investment Solutions",
            description: "Guidance for individuals and investors exploring real estate opportunities aligned with their goals and long-term plans.",
            image: "/images/HomePage/Projects/investment-opportunities.png",
            href: "/contact",
        },
        {
            title: "Property Consulting",
            description: "Professional guidance on property decisions, location potential, and relevant real estate opportunities.",
            image: "/images/HomePage/Projects/investment-opportunities.png",
            href: "/contact",
        },
        {
            title: "Infrastructure Development",
            description: "Planned development focused on roads, utilities, and supporting infrastructure to improve connectivity and livability.",
            image: "/images/HomePage/Projects/investment-opportunities.png",
            href: "/contact",
        },
        {
            title: "Project Management",
            description: "Systematic project planning, coordination, and execution with an emphasis on quality and responsible development.",
            image: "/images/HomePage/Projects/investment-opportunities.png",
            href: "/contact",
        },
    ],
} satisfies KeyServicesData;
