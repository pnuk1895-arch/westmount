"use client";

import { useRef, type ReactNode, type PointerEvent, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
    children: ReactNode;
    className?: string;
    spotlightColor?: string;
}

/** React Bits Spotlight Card pattern, adapted for Westmount's theme. */
export default function SpotlightCard({
    children,
    className,
    spotlightColor = "color-mix(in srgb, var(--color-brand-gold) 22%, transparent)",
}: SpotlightCardProps) {
    const ref = useRef<HTMLDivElement>(null);
    const glow = useRef<HTMLSpanElement>(null);

    function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
        if (event.pointerType === "touch" || !ref.current || !glow.current) return;
        const rect = ref.current.getBoundingClientRect();
        glow.current.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
        glow.current.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    }

    const style: CSSProperties = {
        backgroundImage: `radial-gradient(circle closest-side at var(--mouse-x, 50%) var(--mouse-y, 50%), ${spotlightColor}, transparent)`,
    };

    return (
        <div
            ref={ref}
            onPointerMove={handlePointerMove}
            className={cn("group/spotlight relative isolate overflow-hidden", className)}
        >
            {/* Decorative pointer-following glow, behind the content. */}
            <span
                ref={glow}
                aria-hidden="true"
                style={style}
                className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 motion-safe:group-hover/spotlight:opacity-100 motion-reduce:hidden"
            />
            {children}
        </div>
    );
}
