import type { MouseEventHandler, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ActionButtonProps {
    href: string;
    children: ReactNode;
    variant?: "accent" | "outline";
    className?: string;
    onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export default function ActionButton({
    href, children, variant = "accent", className, onClick,
}: ActionButtonProps) {
    return (
        <Link
            href={href}
            onClick={onClick}
            className={cn(
                "group/button min-h-auto shrink-0 whitespace-nowrap",
                "font-body text-xs font-bold uppercase tracking-wide sm:text-sm",
                "focus-visible:outline-brand-gold rounded-sm",
                variant === "accent"
                    ? "btn-accent hover:bg-brand-orange-light"
                    : cn(
                        "btn-outline border-brand-white/50 bg-transparent",
                        "text-brand-white hover:border-brand-gold",
                        "hover:bg-brand-white/10 hover:text-brand-white"
                    ),
                className
            )}
        >
            {children}
            <ArrowUpRight
                aria-hidden="true"
                className={cn(
                    "size-4 shrink-0 transition-transform duration-300",
                    "motion-safe:group-hover/button:translate-x-0.5",
                    "motion-safe:group-hover/button:-translate-y-0.5",
                    variant === "outline" && "text-brand-gold"
                )}
            />
        </Link>
    );
}
