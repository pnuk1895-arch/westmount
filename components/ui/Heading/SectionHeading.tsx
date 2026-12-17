import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Eyebrow from "@/components/ui/Heading/Eyebrow";
import GlowEyebrow from "./GlowingEyebrow";

interface SectionHeadingProps {
    eyebrow: string;
    title: string;
    description?: string;
    tone?: "light" | "dark";
    align?: "left" | "center";
    className?: string;
    children?: ReactNode;
    changeEyebrow?: boolean
}

export default function SectionHeading({
    eyebrow,
    title,
    description,
    tone = "light",
    align = "left",
    className,
    children,
    changeEyebrow = true
}: SectionHeadingProps) {
    const isDark = tone === "dark";
    const isCenter = align === "center";

    return (
        <div className={cn("flex flex-col gap-4", isCenter && "mx-auto items-center text-center", className)}>
            {
                changeEyebrow ?
                    <Eyebrow tone={isDark ? "gold" : "orange"} centered={isCenter}>
                        {eyebrow}
                    </Eyebrow> : 
                    <GlowEyebrow tone={isDark ? "gold" : "orange"} >
                        {eyebrow}
                    </GlowEyebrow> 
            }
            <h2
                className={cn(
                    "font-heading text-3xl leading-tigher md:text-4xl lg:text-5xl capitalize",
                    isDark && "text-brand-white"
                )}
            >
                {title}
            </h2>
            {description ? (
                <p className={cn("body-description", isCenter && "max-w-2xl", isDark && "text-brand-ivory")}>
                    {description}
                </p>
            ) : null}
            {children}
        </div>
    );
}