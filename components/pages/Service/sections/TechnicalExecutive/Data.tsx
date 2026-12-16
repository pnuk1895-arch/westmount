import { CTABannerProps } from "./TechnicalExecutive";


export type TechnicalExecutionContent = Omit<CTABannerProps, "className">;

export const technicalExecutionData = {
    eyebrow: "Technical Execution",
    title: "Ready to start your next development?",
    description:
        "Connect with our team to explore real estate and development solutions aligned with your goals and long-term plans.",
    ctaLabel: "Start Your Project",
    href: "/contact",
} satisfies TechnicalExecutionContent;
