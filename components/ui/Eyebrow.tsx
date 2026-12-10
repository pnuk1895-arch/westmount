import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface EyebrowProps {
    children: ReactNode;
    tone?: "orange" | "gold";
    className?: string;
}

export default function Eyebrow({ children, tone = "orange", className }: EyebrowProps) {
    return (
        <p
            className={cn(
                "eyebrow flex items-center gap-3",
                tone === "orange" ? "text-brand-orange" : "text-brand-gold",
                className
            )}
        >
            {children}
            <span
                aria-hidden="true"
                className={cn("h-px w-10", tone === "orange" ? "bg-brand-orange" : "bg-brand-gold")}
            />
        </p>
    );
}
