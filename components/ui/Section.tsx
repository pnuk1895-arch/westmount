import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionBackground = "ivory" | "paper" | "alternate" | "forest";

interface SectionProps {
    id?: string;
    background?: SectionBackground;
    /** Set to false for compact strips such as stats. */
    spacious?: boolean;
    className?: string;
    containerClassName?: string;
    children: ReactNode;
}

const backgrounds: Record<SectionBackground, string> = {
    ivory: "bg-brand-ivory",
    paper: "bg-brand-paper",
    alternate: "bg-section-alternate",
    forest: "bg-brand-forest text-brand-white",
};

export default function Section({
    id,
    background = "ivory",
    spacious = true,
    className,
    containerClassName,
    children,
}: SectionProps) {
    return (
        <section
            id={id}
            className={cn(backgrounds[background], spacious ? "section-spacing" : "py-10 md:py-14", className)}
        >
            <div className={cn("content-area", containerClassName)}>{children}</div>
        </section>
    );
}
