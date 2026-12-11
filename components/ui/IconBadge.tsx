import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface IconBadgeProps {
    icon: LucideIcon;
    tone?: "light" | "dark";
    /** "square" gives a sharp, slightly rounded tile instead of a circle. */
    shape?: "circle" | "square";
    className?: string;
}

export default function IconBadge({ icon: Icon, tone = "light", shape = "circle", className }: IconBadgeProps) {
    return (
        <span
            className={cn(
                "flex size-12 shrink-0 items-center justify-center",
                shape === "circle" ? "rounded-full" : "rounded-sm",
                tone === "light"
                    ? "bg-brand-sage text-brand-forest"
                    : "border border-brand-gold/50 bg-brand-forest-light text-brand-gold",
                className
            )}
        >
            <Icon aria-hidden="true" className="size-5" />
        </span>
    );
}