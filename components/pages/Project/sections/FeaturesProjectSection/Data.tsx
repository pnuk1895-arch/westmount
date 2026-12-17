
export interface ProjectImage {
    src: string;
    alt: string;
}

export interface FeaturedProjectData {
    length?: number;
    category: string;
    title: string;
    subtitle: string;
    description: string;
    location: string;
    locationDetail?: string;
    plotSize: string;
    status: string;
    href: string;
    image: ProjectImage;
}

export const featuredProjectData: FeaturedProjectData[] = [
    {
        category: "Residential Development",

        title: "Westmount Greens",

        subtitle: "Premium Villa Plots & Farmhouses",

        description:
            "A thoughtfully planned residential development offering spacious villa plots, modern infrastructure and a serene, green lifestyle.",

        location: "Shital Cut",

        locationDetail: "Near Delhi–Mumbai Expressway",

        plotSize: "10,000 Sq. Ft. Onwards",

        status: "Under Development",

        href: "/projects/westmount-greens",

        image: {
            src: "/images/projects/westmount-greens.webp",
            alt: "Westmount Greens residential development",
        },
    },
    {
        category: "Residential Development",

        title: "Westmount Greens",

        subtitle: "Premium Villa Plots & Farmhouses",

        description:
            "A thoughtfully planned residential development offering spacious villa plots, modern infrastructure and a serene, green lifestyle.",

        location: "Shital Cut",

        locationDetail: "Near Delhi–Mumbai Expressway",

        plotSize: "10,000 Sq. Ft. Onwards",

        status: "Under Development",

        href: "/projects/westmount-greens",

        image: {
            src: "/images/projects/westmount-greens.webp",
            alt: "Westmount Greens residential development",
        },
    },
    {
        category: "Residential Development",

        title: "Westmount Greens",

        subtitle: "Premium Villa Plots & Farmhouses",

        description:
            "A thoughtfully planned residential development offering spacious villa plots, modern infrastructure and a serene, green lifestyle.",

        location: "Shital Cut",

        locationDetail: "Near Delhi–Mumbai Expressway",

        plotSize: "10,000 Sq. Ft. Onwards",

        status: "Under Development",

        href: "/projects/westmount-greens",

        image: {
            src: "/images/projects/westmount-greens.webp",
            alt: "Westmount Greens residential development",
        },
    },
]
