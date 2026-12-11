"use client";

import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { popIn } from "@/lib/animation";
import { StaggerItem } from "@/components/ui/Motion";

interface CheckListItemProps {
    children: ReactNode;
    className?: string;
}

/** List row with an animated check. Animates automatically inside <Stagger as="ul">. */
export default function CheckListItem({ children, className }: CheckListItemProps) {
    return (
        <StaggerItem
            as="li"
            direction="left"
            className={cn(
                "flex items-start gap-4 border-b border-brand-gold/20 pb-4",
                "last:border-b-0 last:pb-0",
                className
            )}
        >
            <motion.span
                variants={popIn}
                className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-sm bg-brand-orange text-brand-white"
            >
                <Check aria-hidden="true" className="size-4" strokeWidth={3} />
            </motion.span>

            <span className="font-body text-base font-medium leading-relaxed text-brand-charcoal md:text-lg">
                {children}
            </span>
        </StaggerItem>
    );
}