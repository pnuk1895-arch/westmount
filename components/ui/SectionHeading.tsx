import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Eyebrow from "@/components/ui/Eyebrow";

interface SectionHeadingProps {
    eyebrow: string;
    title: string;
    description?: string;
    tone?: "light" | "dark";
    className?: string;
    children?: ReactNode;
}

export default function SectionHeading({
    eyebrow,
    title,
    description,
    tone = "light",
    className,
    children,
}: SectionHeadingProps) {
    const isDark = tone === "dark";

    return (
        <div className={cn("flex flex-col gap-4", className)}>
            <Eyebrow tone={isDark ? "gold" : "orange"}>{eyebrow}</Eyebrow>
            <h2
                className={cn(
                    "font-heading text-3xl leading-tight md:text-4xl lg:text-5xl",
                    isDark && "text-brand-white"
                )}
            >
                {title}
            </h2>
            {description ? (
                <p className={cn("body-description", isDark && "text-brand-ivory")}>{description}</p>
            ) : null}
            {children}
        </div>
    );
}
