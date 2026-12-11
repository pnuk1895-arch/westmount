import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EyebrowProps {
    children: ReactNode;
    tone?: "orange" | "gold";
    /** Adds a line on both sides of the label (used for centered headings). */
    centered?: boolean;
    className?: string;
}

export default function Eyebrow({ children, tone = "orange", centered = false, className }: EyebrowProps) {
    const line = cn("h-px w-10", tone === "orange" ? "bg-brand-orange" : "bg-brand-gold");

    return (
        <p
            className={cn(
                "eyebrow flex items-center gap-3",
                centered && "justify-center",
                tone === "orange" ? "text-brand-orange" : "text-brand-gold",
                className
            )}
        >
            {centered ? <span aria-hidden="true" className={line} /> : null}
            {children}
            <span aria-hidden="true" className={line} />
        </p>
    );
}