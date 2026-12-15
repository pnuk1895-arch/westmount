import { Scale, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

import {
    termsData,
    type TermItem as TermItemType,
    type TermsData,
} from "./Data";
import MountainBackground from "@/components/ui/MountainBackground";

/* ==========================================
   PREMIUM ICON TILE
   Forest tile with gold icon (items) or light
   gold tile with forest icon (header).
========================================== */

interface PremiumIconProps {
    icon: LucideIcon;
    tone?: "forest" | "gold";
    className?: string;
    iconClassName?: string;
}

function PremiumIcon({
    icon: Icon,
    tone = "forest",
    className,
    iconClassName,
}: PremiumIconProps) {
    return (
        <span
            className={cn(
                "relative isolate flex shrink-0 items-center justify-center overflow-hidden",
                "rounded-button ring-1 shadow-glass",
                "transition-transform duration-300 group-hover:-translate-y-0.5",
                tone === "forest"
                    ? "bg-linear-to-br from-brand-forest-light via-brand-forest to-brand-forest-dark text-brand-gold ring-brand-gold/60"
                    : "bg-linear-to-br from-brand-white via-brand-ivory to-brand-gold/30 text-brand-forest ring-brand-gold/50",
                className
            )}
        >
            {/* Soft glass highlight on the top half */}
            <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 -z-10 h-1/2 bg-linear-to-b from-brand-white/25 to-transparent"
            />

            <Icon
                aria-hidden="true"
                strokeWidth={1.5}
                className={cn("size-5 sm:size-7 lg:size-8", iconClassName)}
            />
        </span>
    );
}



/* ==========================================
   DECORATIVE GOLDEN WAVES
========================================== */

function DecorativeWaves() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
        >
            {/* Left waves */}
            <svg
                viewBox="0 0 420 320"
                fill="none"
                className={cn(
                    "absolute -left-20 top-1/3",
                    "hidden w-80 md:block xl:w-96",
                    "text-brand-gold/35"
                )}
            >
                {Array.from({ length: 8 }, (_, index) => (
                    <path
                        key={index}
                        d={`M -20 ${290 + index * 9}
                            C 90 ${250 + index * 9},
                              110 ${90 + index * 9},
                              440 ${30 + index * 9}`}
                        stroke="currentColor"
                        strokeWidth="0.8"
                    />
                ))}
            </svg>

            {/* Right waves */}
            <svg
                viewBox="0 0 420 320"
                fill="none"
                className={cn(
                    "absolute -right-20 bottom-20",
                    "hidden w-80 md:block xl:w-96",
                    "rotate-180 text-brand-gold/35"
                )}
            >
                {Array.from({ length: 8 }, (_, index) => (
                    <path
                        key={index}
                        d={`M -20 ${290 + index * 9}
                            C 90 ${250 + index * 9},
                              110 ${90 + index * 9},
                              440 ${30 + index * 9}`}
                        stroke="currentColor"
                        strokeWidth="0.8"
                    />
                ))}
            </svg>
        </div>
    );
}

/* ==========================================
   TERMS SECTION HEADER
========================================== */

interface TermsSectionHeaderProps {
    title: string;
    subtitle: string;
    className?: string;
}

function TermsSectionHeader({
    title,
    subtitle,
    className,
}: TermsSectionHeaderProps) {
    return (
        <header
            className={cn(
                "flex items-center gap-4",
                "border-b border-brand-gold/50",
                "pb-6 sm:gap-5 sm:pb-7",
                "lg:gap-7 lg:pb-8",
                className
            )}
        >
            {/* Legal Icon */}
            <PremiumIcon
                icon={Scale}
                tone="gold"
                className="size-14 xs:size-16 sm:size-20 lg:size-24"
                iconClassName="size-8 xs:size-9 sm:size-11 lg:size-14"
            />

            {/* Vertical Divider */}
            <span
                aria-hidden="true"
                className={cn(
                    "w-px shrink-0 bg-brand-gold",
                    "h-12 sm:h-16 lg:h-20"
                )}
            />

            {/* Heading Content */}
            <div className="min-w-0 flex-1">
                <h2
                    className={cn(
                        "font-heading font-medium text-heading",
                        "text-xl leading-snug",
                        "sm:text-2xl lg:text-3xl",
                        "xl:text-4xl"
                    )}
                >
                    {title}
                </h2>

                <p
                    className={cn(
                        "mt-2 font-body italic text-description",
                        "text-xs leading-relaxed",
                        "sm:text-sm lg:text-lg"
                    )}
                >
                    {subtitle}
                </p>
            </div>
        </header>
    );
}

/* ==========================================
   TERM NUMBER BADGE
========================================== */

function TermNumber({
    index,
    className,
}: {
    index: number;
    className?: string;
}) {
    return (
        <span
            aria-hidden="true"
            className={cn(
                "inline-flex shrink-0 items-center justify-center",
                "h-8 w-9 rounded-button",
                "bg-linear-to-b from-brand-gold to-brand-gold/75 text-brand-forest",
                "ring-1 ring-brand-white/50 shadow-glass",
                "font-heading text-sm font-medium",
                "xs:w-10 xs:text-base",
                "sm:h-11 sm:w-14 sm:text-xl",
                "lg:h-12 lg:w-16 lg:text-2xl",
                className
            )}
        >
            {String(index + 1).padStart(2, "0")}
        </span>
    );
}

/* ==========================================
   INDIVIDUAL TERM ITEM
========================================== */

interface TermItemProps {
    item: TermItemType;
    index: number;
    className?: string;
}

function TermItem({
    item,
    index,
    className,
}: TermItemProps) {
    const Icon = item.icon;

    return (
        <li
            id={item.id}
            className={cn(
                "group flex items-start gap-3",
                "py-6 scroll-mt-24",
                "xs:gap-4",
                "sm:items-center sm:gap-6 sm:py-7",
                "lg:gap-8 lg:py-8",
                className
            )}
        >
            {/* Number, Divider and Icon */}
            <div
                className={cn(
                    "flex shrink-0 items-center",
                    "gap-2 xs:gap-3",
                    "sm:gap-5 lg:gap-7"
                )}
            >
                <TermNumber index={index} />

                <span
                    aria-hidden="true"
                    className={cn(
                        "w-px shrink-0 bg-brand-gold/70",
                        "h-8 sm:h-12 lg:h-16"
                    )}
                />

            </div>

            {/* Text Content */}
            <div className="min-w-0 flex-1">
                <h3
                    className={cn(
                        "font-heading font-medium text-heading",
                        "text-base leading-snug",
                        "xs:text-lg sm:text-xl lg:text-2xl"
                    )}
                >
                    {item.title}
                </h3>

                <p
                    className={cn(
                        "mt-2 font-body font-normal",
                        "text-sm leading-relaxed text-description",
                        "sm:text-base lg:leading-relaxed"
                    )}
                >
                    {item.description}
                </p>
            </div>
        </li>
    );
}

/* ==========================================
   REUSABLE TERMS CARD
========================================== */

interface TermsCardProps {
    data: TermsData;
    className?: string;
}

function TermsCard({
    data,
    className,
}: TermsCardProps) {
    return (
        <article
            className={cn(
                "relative overflow-hidden",
                "rounded-glass",
                "border border-brand-gold/35",
                "bg-linear-to-b from-brand-white to-brand-paper",
                "shadow-premium",
                "p-5 xs:p-6 sm:p-8",
                "lg:p-10 xl:p-12",
                className
            )}
        >
            {/* Gold accent line across the top edge */}
            <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-brand-gold to-transparent"
            />

            <TermsSectionHeader
                title={data.title}
                subtitle={data.subtitle}
            />

            {/* Introduction */}
            <p
                className={cn(
                    "mt-6 font-body font-normal",
                    "text-sm leading-relaxed text-description",
                    "sm:mt-7 sm:text-base",
                    "lg:mt-8 lg:text-lg"
                )}
            >
                {data.description}
            </p>

            {/* Terms and Conditions */}
            <ol
                role="list"
                className={cn(
                    "mt-2 list-none",
                    "divide-y divide-brand-gold/30",
                    "sm:mt-4"
                )}
            >
                {data.items.map((item, index) => (
                    <TermItem
                        key={item.id}
                        item={item}
                        index={index}
                        className="last:pb-0"
                    />
                ))}
            </ol>
        </article>
    );
}

/* ==========================================
   MAIN TERMS SECTION
========================================== */

interface TermsSectionProps {
    data?: TermsData;
    className?: string;
}

export default function TermsSection({
    data = termsData,
    className,
}: TermsSectionProps) {
    return (
        <section
            aria-label={data.title}
            className={cn(
                "relative isolate overflow-hidden",
                "bg-linear-to-b from-brand-ivory to-brand-sage/30",
                "px-4 pt-8 pb-20",
                "sm:px-6 sm:pt-12 sm:pb-28",
                "lg:px-10 lg:pt-14 lg:pb-36",
                "xl:pt-16 xl:pb-40",
                className
            )}
        >
            {/* Decorative Background */}
            <DecorativeWaves />
            <MountainBackground />

            {/* Main Content Container */}
            <div className="relative z-10 mx-auto w-full max-w-content-area">
                <TermsCard
                    data={data}
                    className="mx-auto w-full max-w-5xl"
                />
            </div>
        </section>
    );
}