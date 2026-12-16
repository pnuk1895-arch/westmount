export interface HeroSlide {
    id: string;
    image: string;
    eyebrow: string;
    heading: readonly [string, string, string];
    description: string;
}

// Static editorial copy. Images are illustrative concepts, not verified project photographs.
export const heroSlides: readonly HeroSlide[] = [
    {
        id: "gateway",
        image: "/images/HomePage/hero/gateway.webp",
        eyebrow: "Real Estate & Land Development",
        heading: ["Building Trust.", "Creating Value.", "Shaping the Future."],
        description: "Premium real estate and master-planned land developments that create better spaces, stronger communities, and lasting value for generations.",
    },
    {
        id: "residential",
        image: "/images/HomePage/hero/residential-plots.webp",
        eyebrow: "Residential Plots",
        heading: ["Thoughtfully Planned.", "Designed for Life.", "Built for Tomorrow."],
        description: "Our approach to residential land focuses on promising locations, thoughtful planning and opportunities for future communities.",
    },
    {
        id: "infrastructure",
        image: "/images/HomePage/hero/infrastructure.webp",
        eyebrow: "Infrastructure & Planning",
        heading: ["Planning with Purpose.", "Building Connections.", "Enabling Growth."],
        description: "We believe planned development and modern infrastructure can create meaningful spaces and a stronger foundation for tomorrow.",
    },
    {
        id: "land-development",
        image: "/images/HomePage/hero/land-development.webp",
        eyebrow: "Land Development",
        heading: ["Identifying Potential.", "Developing Land.", "Creating Lasting Value."],
        description: "We focus on transparent real estate solutions, promising locations and sustainable development with a long-term perspective.",
    },
];
