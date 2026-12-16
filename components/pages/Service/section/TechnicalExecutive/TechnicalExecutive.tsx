import Section from "@/components/ui/Section";
import { cn } from "@/lib/utils";
import Link from "next/link";
import {
    Reveal,
    Stagger,
    StaggerItem,
} from "@/components/ui/Motion";
import {
    technicalExecutionData,
    type TechnicalExecutionContent,
} from "./Data";


interface TechnicalExecutionProps {
    data?: TechnicalExecutionContent;
    className?: string;
}

export interface CTABannerProps {
    eyebrow?: string;
    title: string;
    description: string;
    ctaLabel: string;
    href: string;
    className?: string;
    showBackdrop?: boolean;
}

/** Reusable, icon-free call-to-action banner. */
function CTABanner({
    eyebrow,
    title,
    description,
    ctaLabel,
    href,
    className,
    showBackdrop = true,
}: CTABannerProps) {
    return (
        <Reveal direction="up" once>
            <div
                className={cn(
                    "group/banner relative isolate overflow-hidden rounded-button",
                    "border border-brand-gold/20 bg-linear-to-r",
                    "from-brand-forest-dark to-brand-forest-light",
                    "px-6 py-7 sm:px-8 md:px-10 lg:px-14",
                    "transition-shadow duration-300 hover:shadow-premium",
                    className
                )}
            >
                {/* Decorative architectural background */}
                {showBackdrop && (
                    <svg
                        viewBox="0 0 320 160"
                        preserveAspectRatio="xMaxYMax meet"
                        aria-hidden="true"
                        focusable="false"
                        className={cn(
                            "pointer-events-none absolute right-0 bottom-0 -z-10",
                            "h-full w-72 text-brand-sage opacity-10",
                            "motion-safe:transition-transform",
                            "motion-safe:duration-700",
                            "motion-safe:group-hover/banner:scale-105"
                        )}
                    >
                        <g fill="currentColor">
                            <path d="M0 160v-40l38-22 26 10v52Z" />
                            <path d="M70 160V85l45-24 32 12v87Z" />
                            <path d="M152 160V49l48-25 39 14v122Z" />
                            <path d="M245 160V25l44-25 31 15v145Z" />
                        </g>

                        <g
                            fill="none"
                            className="stroke-brand-forest-dark"
                            strokeWidth="2"
                        >
                            <path d="M38 98v62M115 61v99M200 24v136M289 0v160" />

                            <path d="M82 92l20-10v13l-20 10ZM82 119l20-10v13l-20 10ZM164 61l24-12v15l-24 12ZM164 91l24-12v15l-24 12ZM164 121l24-12v15l-24 12ZM257 38l22-12v15l-22 12ZM257 69l22-12v15l-22 12ZM257 100l22-12v15l-22 12Z" />
                        </g>
                    </svg>
                )}

                {/* Banner content and CTA */}
                <Stagger
                    stagger={0.15}
                    delay={0.15}
                    className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10"
                >
                    {/* Text content */}
                    <div className="flex min-w-0 flex-1 flex-col gap-2">

                        {/* Eyebrow */}
                        {eyebrow && (
                            <StaggerItem direction="left">
                                <div className="flex items-center gap-2 font-body text-xs font-bold uppercase tracking-widest text-brand-gold">
                                    <span
                                        aria-hidden="true"
                                        className="size-1 rounded-full bg-brand-gold"
                                    />

                                    {eyebrow}

                                    <span
                                        aria-hidden="true"
                                        className="size-1 rounded-full bg-brand-gold"
                                    />
                                </div>
                            </StaggerItem>
                        )}

                        {/* Heading */}
                        <StaggerItem direction="up">
                            <h2 className="font-heading text-2xl font-semibold leading-tight text-brand-ivory sm:text-3xl lg:text-4xl">
                                {title}
                            </h2>
                        </StaggerItem>

                        {/* Description */}
                        <StaggerItem direction="up">
                            <p className="max-w-3xl font-body text-sm leading-relaxed text-brand-ivory md:text-base">
                                {description}
                            </p>
                        </StaggerItem>

                    </div>

                    {/* CTA button */}
                    <StaggerItem
                        direction="up"
                        className="w-full sm:w-auto lg:shrink-0"
                    >
                        <Link
                            href={href}
                            className={cn(
                                "inline-flex min-h-12 w-full items-center justify-center",
                                "rounded-button bg-brand-gold px-6 py-3 sm:w-auto lg:px-8",
                                "text-center font-body text-xs font-bold uppercase",
                                "tracking-widest text-brand-forest sm:text-sm",
                                "transition-colors duration-300",
                                "hover:bg-brand-orange-light",
                                "motion-safe:transition-all",
                                "motion-safe:hover:-translate-y-0.5",
                                "motion-safe:active:scale-95",
                                "focus-visible:outline-2",
                                "focus-visible:outline-offset-4",
                                "focus-visible:outline-brand-ivory"
                            )}
                        >
                            {ctaLabel}
                        </Link>
                    </StaggerItem>
                </Stagger>
            </div>
        </Reveal>
    );
}


/** Compact CTA section for the Services page. */
export default function TechnicalExecution({
    data = technicalExecutionData,
    className,
}: TechnicalExecutionProps) {
    return (
        <Section
            id="technical-execution"
            background="paper"
            spacious={false}
            className={cn("py-8 md:py-10", className)}
        >
            <CTABanner {...data} />
        </Section>
    );
}
