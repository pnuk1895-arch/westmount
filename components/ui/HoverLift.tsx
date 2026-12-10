"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HoverLiftProps {
    children: ReactNode;
    className?: string;
    /** Distance in px the element rises on hover. */
    lift?: number;
}

/** Reusable framer-motion hover wrapper used by every card. */
export default function HoverLift({ children, className, lift = 8 }: HoverLiftProps) {
    const reduceMotion = useReducedMotion();

    return (
        <motion.div
            className={cn("h-full", className)}
            whileHover={reduceMotion ? undefined : { y: -lift }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
        >
            {children}
        </motion.div>
    );
}
