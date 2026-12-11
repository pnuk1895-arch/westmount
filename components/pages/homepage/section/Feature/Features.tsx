"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, MapPin, Layers3, Trees, ChartNoAxesCombined, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface Feature {
    title: string;
    description: string;
    href: string;
    icon: LucideIcon;
}

const defaultFeatures: readonly Feature[] = [
    { title: "Strategic Locations", description: "High-potential, well-connected lands.", href: "#why-choose-us", icon: MapPin },
    { title: "Transparent Process", description: "Clear, compliant, and customer-first.", href: "#values", icon: Layers3 },
    { title: "Planned Development", description: "Thoughtful design for livable, thriving communities.", href: "#projects", icon: Trees },
    { title: "Long-Term Value", description: "Sustainable growth for today and tomorrow.", href: "#vision", icon: ChartNoAxesCombined },
];

interface FeaturesProps {
    items?: readonly Feature[];
    className?: string;
}

function FeatureIcon({ Icon }: { Icon: LucideIcon }) {
    return (
        <span aria-hidden="true" className={cn(
            "relative isolate flex size-12 shrink-0 overflow-hidden border border-brand-gold/45 rounded-full p-px sm:size-14",
            "bg-brand-gold/45 transition-colors duration-300",
            "group-hover/feature:bg-brand-gold/80 group-focus-visible/feature:bg-brand-gold/80"
        )}>
            {/* Only the conic-gradient border rotates; the icon stays stationary. */}
            <span className={cn(
                "pointer-events-none absolute -inset-1/2",
                "bg-conic from-transparent via-brand-orange-light to-transparent",
                "opacity-0 transition-opacity duration-300",
                "group-hover/feature:opacity-100 group-focus-visible/feature:opacity-100",
                "motion-safe:group-hover/feature:animate-spin motion-safe:group-focus-visible/feature:animate-spin"
            )} />
            <span className="relative flex size-full items-center justify-center rounded-md bg-brand-forest-dark">
                <Icon strokeWidth={1.5} className={cn(
                    "size-6 text-brand-gold transition-all duration-300 sm:size-7",
                    "group-hover/feature:text-brand-orange-light",
                    "motion-safe:group-hover/feature:scale-110"
                )} />
            </span>
        </span>
    );
}

function FeatureCard({ item, index }: { item: Feature; index: number }) {
    const reduceMotion = useReducedMotion() === true;
    return (
        <motion.li
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : index * 0.07 }}
            className={cn(
                "min-w-0 border-brand-white/10",
                "border-b last:border-b-0 sm:border-b-0",
                index % 2 === 1 && "sm:border-l",
                index >= 2 && "sm:border-t lg:border-t-0",
                index > 0 && "lg:border-l"
            )}>
            <Link href={item.href} className={cn(
                "group/feature relative isolate flex h-full items-start gap-3 overflow-hidden px-4 py-3.5 sm:px-5 lg:px-4 xl:px-6 lg:py-7",
                "focus-visible:outline-brand-gold focus-visible:outline-offset-0"
            )}>
                <span aria-hidden="true" className={cn(
                    "pointer-events-none absolute inset-0 -z-10",
                    "bg-linear-to-br from-brand-forest-light/60 to-transparent",
                    "opacity-0 transition-opacity duration-500",
                    "group-hover/feature:opacity-100 group-focus-visible/feature:opacity-100"
                )} />
                <FeatureIcon Icon={item.icon} />
                <div className="relative min-w-0 flex-1">
                    <h2 className="font-body text-sm font-semibold leading-snug text-brand-white lg:text-sm xl:text-base">
                        {item.title}
                    </h2>
                    <p className="mt-1 font-body text-xs leading-relaxed text-brand-white/85 sm:text-sm">
                        {item.description}
                    </p>
                    {/* One theme-coloured line travels from left to right. */}
                    <span aria-hidden="true" className={cn(
                        "pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 rounded-full",
                        "bg-linear-to-r from-brand-orange via-brand-gold to-transparent",
                        "transition-transform duration-500 ease-out motion-reduce:transition-none",
                        "group-hover/feature:scale-x-100 group-focus-visible/feature:scale-x-100"
                    )} />
                </div>
                <ArrowUpRight aria-hidden="true" className={cn(
                    "mt-0.5 size-4 shrink-0 text-brand-gold transition-transform duration-300",
                    "motion-safe:group-hover/feature:translate-x-0.5",
                    "motion-safe:group-hover/feature:-translate-y-0.5"
                )} />
            </Link>
        </motion.li>
    );
}

export default function Features({ items = defaultFeatures, className }: FeaturesProps) {
    return (
        <section aria-label="Westmount strengths" className={cn(
            "border-t border-brand-gold/40 bg-brand-forest-dark", className
        )}>
            <ul className="mx-auto grid max-w-content-area grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {items.map((item, index) => <FeatureCard key={item.title} item={item} index={index} />)}
            </ul>
        </section>
    );
}
