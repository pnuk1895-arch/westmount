
import { cn } from "@/lib/utils";

import {
    whyInvestData,
    type WhyInvestData,
    type InvestFeature,
} from "./Data";
import MountainBackground from "@/components/ui/MountainBackground";




/* ==========================================
   SECTION HEADING
========================================== */

interface InvestHeadingProps {
    eyebrow: string;
    title: string;
    highlight: string;
    className?: string;
}

function InvestHeading({
    eyebrow,
    title,
    highlight,
    className,
}: InvestHeadingProps) {
    return (
        <header
            className={cn(
                "flex min-w-0 flex-col justify-center",
                "text-center lg:text-left",
                className
            )}
        >
            {/* Eyebrow */}
            <div
                className={cn(
                    "flex items-center justify-center gap-3",
                    "lg:justify-start"
                )}
            >
                <span
                    aria-hidden="true"
                    className="h-px w-8 shrink-0 bg-brand-gold sm:w-10"
                />

                <p
                    className={cn(
                        "font-body text-xs font-semibold",
                        "uppercase tracking-widest",
                        "text-brand-orange-dark"
                    )}
                >
                    {eyebrow}
                </p>
            </div>

            {/* Main Heading */}
            <h2
                className={cn(
                    "mt-3 font-heading font-medium",
                    "text-3xl leading-tight text-heading",
                    "sm:text-4xl",
                    "lg:text-3xl xl:text-4xl"
                )}
            >
                <span className="block">
                    {title}
                </span>

                <span className="block">
                    {highlight}
                </span>
            </h2>
        </header>
    );
}

/* ==========================================
   FEATURE ICON
========================================== */

function FeatureIcon({
    icon: Icon,
}: {
    icon: InvestFeature["icon"];
}) {
    return (
        <div
            className={cn(
                "flex shrink-0 items-center justify-center",
                "size-14 rounded-full",
                "bg-brand-gold/15",
                "sm:size-16 lg:size-18"
            )}
        >
            <Icon
                aria-hidden="true"
                strokeWidth={1.5}
                className={cn(
                    "size-7 text-brand-orange-dark",
                    "sm:size-8 lg:size-9"
                )}
            />
        </div>
    );
}

/* ==========================================
   INDIVIDUAL FEATURE
========================================== */

interface InvestFeatureItemProps {
    feature: InvestFeature;
    className?: string;
}

function InvestFeatureItem({
    feature,
    className,
}: InvestFeatureItemProps) {
    return (
        <li
            className={cn(
                "relative flex min-w-0 flex-col",
                "items-center justify-start",
                "gap-3 px-2 text-center",
                "sm:gap-4 lg:px-3",
                className
            )}
        >
            <FeatureIcon icon={feature.icon} />

            <p
                className={cn(
                    "font-heading font-normal",
                    "text-base leading-snug text-heading",
                    "sm:text-lg lg:text-base xl:text-lg"
                )}
            >
                <span className="block">
                    {feature.title}
                </span>

                <span className="block">
                    {feature.subtitle}
                </span>
            </p>
        </li>
    );
}

/* ==========================================
   RESPONSIVE FEATURES GRID
========================================== */

interface InvestFeaturesProps {
    features: readonly InvestFeature[];
    className?: string;
}

function InvestFeatures({
    features,
    className,
}: InvestFeaturesProps) {
    return (
        <ul
            role="list"
            className={cn(
                "grid grid-cols-2",
                "gap-x-3 gap-y-8",
                "md:grid-cols-4 md:gap-x-0",
                className
            )}
        >
            {features.map((feature, index) => (
                <InvestFeatureItem
                    key={feature.id}
                    feature={feature}
                    className={cn(
                        index !== 0 &&
                            "md:before:absolute md:before:bottom-0",
                        index !== 0 &&
                            "md:before:left-0 md:before:h-16",
                        index !== 0 &&
                            "md:before:w-px md:before:bg-brand-gold/40"
                    )}
                />
            ))}
        </ul>
    );
}

/* ==========================================
   WHY INVEST SECTION
========================================== */

interface WhyInvestSectionProps {
    data?: WhyInvestData;
    className?: string;
    showMountains?: boolean;
}

export default function WhyInvestSection({
    data = whyInvestData,
    className,
    showMountains = true,
}: WhyInvestSectionProps) {
    return (
        <section
            aria-label={`${data.title} ${data.highlight}`}
            className={cn(
                "relative isolate overflow-hidden",
                "bg-brand-ivory",
                " pt-10 sm:pt-12",
                " lg:pt-14",
                showMountains
                    ? "pb-24 sm:pb-32 lg:pb-40"
                    : "pb-10 sm:pb-12 lg:pb-14",
                className
            )}
        >
            {/* Background Decoration */}
            {showMountains && <MountainBackground />}

            {/* Main Container */}
            <div
                className={cn(
                    "relative z-10 content-area",
                    "",
                    "grid grid-cols-1 items-center",
                    "gap-10 lg:grid-cols-12 lg:gap-6"
                )}
            >
                {/* Left Side Heading */}
                <InvestHeading
                    eyebrow={data.eyebrow}
                    title={data.title}
                    highlight={data.highlight}
                    className={cn(
                        "lg:col-span-4",
                        "lg:self-stretch",
                        "lg:border-r lg:border-brand-gold",
                        "lg:pr-6 xl:pr-8"
                    )}
                />

                {/* Right Side Features */}
                <InvestFeatures
                    features={data.features}
                    className="lg:col-span-8"
                />
            </div>
        </section>
    );
}
