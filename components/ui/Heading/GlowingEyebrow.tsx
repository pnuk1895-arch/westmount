import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlowEyebrowProps {
    children: ReactNode;
    tone?: "orange" | "gold";
    /** "dark" for forest or image backgrounds, "light" for ivory or paper backgrounds. */
    surface?: "dark" | "light";
    className?: string;
}

/** Modern outlined capsule eyebrow with a glowing, softly pulsing dot. */
export default function GlowEyebrow({
    children,
    tone = "orange",
    surface = "light",
    className,
}: GlowEyebrowProps) {
    const isOrange = tone === "orange";
    const isDark = surface === "dark";

    return (
        <p
            className={cn(
                "eyebrow inline-flex max-w-full items-center gap-2.5",
                "rounded-full border px-4 py-2 leading-snug",
                "transition-colors duration-300",

                isDark
                    ? cn(
                        "bg-brand-forest-dark/40 backdrop-blur-sm",
                        isOrange
                            ? "border-brand-orange/50 text-brand-orange"
                            : "border-brand-gold/50 text-brand-gold"
                    )
                    : cn(
                        "bg-brand-white/60",
                        isOrange
                            ? "border-brand-orange/40 text-brand-orange-dark"
                            : "border-brand-gold/60 text-brand-forest"
                    ),

                className
            )}
        >
            {/* Glowing dot */}

            <span aria-hidden="true" className="relative flex size-2.5 shrink-0 items-center justify-center">
                <span
                    className={cn(
                        "absolute inline-flex size-full rounded-full opacity-60",
                        "animate-ping motion-reduce:animate-none",
                        isOrange ? "bg-brand-orange" : "bg-brand-gold"
                    )}
                />
                <span
                    className={cn(
                        "relative inline-flex size-1.5 rounded-full shadow-lg",
                        isOrange ? "bg-brand-orange shadow-brand-orange" : "bg-brand-gold shadow-brand-gold"
                    )}
                />
            </span>

            <span>{children}</span>
        </p>
    );
}