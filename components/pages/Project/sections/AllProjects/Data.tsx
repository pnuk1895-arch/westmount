
export type ProjectStatus =
    | "Upcoming"
    | "Under Development"
    | "Planning"
    | "Coming Soon"
    | "Completed"
    | "Details on Request";

export interface ProjectItem {
    id: string;
    title: string;
    category: string;
    description?: string;
    location: string;
    status: ProjectStatus;
    image: string;
    imageAlt: string;
    href: string;
}

export interface AllProjectsData {
    eyebrow: string;
    title: string;
    description?: string;
    projects: readonly ProjectItem[];
}

export const allProjectsData: AllProjectsData = {
    eyebrow: "EXPLORE OUR PORTFOLIO",

    title: "All Projects",

    description:
        "Discover thoughtfully planned real estate and infrastructure development opportunities focused on strategic locations, quality planning and long-term value.",

    projects: [
        {
            id: "residential-plots",
            title: "Residential Plots",
            category: "Residential",
            description:
                "Thoughtfully planned residential plot opportunities focused on connectivity, future development and customer aspirations.",
            location: "Location on Request",
            status: "Details on Request",
            image: "/images/projects/residential-plots.webp",
            imageAlt: "Illustrative landscaped residential plotted development",
            href: "/contact",
        },
        {
            id: "land-development",
            title: "Land Development",
            category: "Land Development",
            description:
                "Strategic land development focused on promising locations, responsible planning and sustainable growth.",
            location: "Location on Request",
            status: "Details on Request",
            image: "/images/projects/land-development.webp",
            imageAlt: "Illustrative planned land development with internal roads",
            href: "/contact",
        },
        {
            id: "infrastructure-development",
            title: "Infrastructure Development",
            category: "Infrastructure",
            description:
                "Planned infrastructure development focused on quality execution, connectivity and the evolving needs of modern India.",
            location: "Location on Request",
            status: "Details on Request",
            image: "/images/projects/infrastructure-development.webp",
            imageAlt: "Illustrative modern infrastructure development",
            href: "/contact",
        },
        {
            id: "real-estate-investment",
            title: "Real Estate Investment",
            category: "Investment Opportunities",
            description:
                "Value-oriented real estate opportunities focused on strategic locations, professional guidance and long-term growth potential.",
            location: "Location on Request",
            status: "Details on Request",
            image: "/images/projects/real-estate-investment.webp",
            imageAlt: "Illustrative real estate investment and property development",
            href: "/contact",
        },
    ],
};
