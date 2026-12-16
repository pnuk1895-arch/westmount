import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { MountainBackground } from "@/public/svg/OurVision";

interface EmblemBadgeProps {
    children: ReactNode;
    className?: string;
}
import Section from "@/components/ui/Section";
import { Reveal, GrowLine } from "@/components/ui/Motion";

import {
    ourCommitmentData,
    type CommitmentData,
} from "./Data";

interface OurCommitmentProps {
    data?: CommitmentData;
}
/** Decorative illustration of trust and development. */
function CommitmentIcon() {
    return (
        <svg
            viewBox="0 0 64 64"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            focusable="false"
            aria-hidden="true"
            className="size-12 sm:size-14 lg:size-16"
        >
            <path d="M32 4c-7 6-15 8-24 10v15c0 15 9 25 24 31 15-6 24-16 24-31V14C47 12 39 10 32 4Z" />

            <path d="M32 11c-6 4-12 6-18 8v10c0 12 7 20 18 25 11-5 18-13 18-25V19c-6-2-12-4-18-8Z" />

            <path d="M26 51V23l12 4v24M20 46V34l6-3M38 33l6 3v10M30 29l4 1M30 35l4 1M30 41l4 1M30 47l4 1" />
        </svg>
    );
}

/** Decorative premium emblem with concentric brand-coloured rings. */
function EmblemBadge({ children, className }: EmblemBadgeProps) {
    return (
        <div
            aria-hidden="true"
            className={cn(
                "group/emblem relative mx-auto flex size-26 items-center justify-center rounded-full border border-brand-orange p-1.5 sm:size-32 lg:size-38",
                "transition-shadow duration-300 hover:shadow-premium",
                className
            )}
        >
            <div className="relative flex size-full items-center justify-center rounded-full bg-linear-to-br from-brand-forest-dark to-brand-forest-light text-brand-ivory transition-transform duration-300 motion-safe:group-hover/emblem:scale-[1.03] motion-reduce:transition-none">
                <span className="pointer-events-none absolute inset-2 rounded-full border border-brand-gold/55" />
                {children}
            </div>
        </div>
    );
}


export default function OurCommitment({
    data = ourCommitmentData,
}: OurCommitmentProps) {
    const {
        id,
        title,
        descriptionBefore,
        companyName,
        descriptionAfter,
        signature,
    } = data;

    return (
        <Section
            id={id}
            background="ivory"
            spacious={false}
            className="relative isolate overflow-hidden py-16 sm:py-20 lg:pt-40 lg:pb-9"
            containerClassName="relative z-10 mx-auto max-w-content-area px-5 sm:px-8"
        >
            {/* Decorative mountain background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 -z-10 w-screen -translate-x-1/2"
            >
                <MountainBackground />
            </div>

            {/* Main content */}
            <div className="mx-auto flex max-w-4xl flex-col items-center text-center">

                {/* Commitment emblem */}
                <Reveal direction="scale">
                    <EmblemBadge>
                        <CommitmentIcon />
                    </EmblemBadge>
                </Reveal>

                {/* Section heading */}
                <Reveal delay={0.1} className="mt-6 sm:mt-7">
                    <h2
                        id={`${id}-heading`}
                        className="font-heading text-[clamp(1.65rem,3.6vw,3.25rem)] font-bold uppercase leading-tight tracking-wide text-heading"
                    >
                        {title}
                    </h2>
                </Reveal>

                {/* Animated accent line */}
                <GrowLine
                    delay={0.2}
                    className="mt-5 h-1 w-20 rounded-full bg-brand-orange sm:mt-6 sm:w-32"
                />

                {/* Description */}
                <Reveal
                    delay={0.25}
                    className="mt-6 max-w-3xl sm:mt-7"
                >
                    <p className="font-body text-base leading-[1.7] font-medium text-description sm:text-lg lg:text-[1.4rem] lg:leading-[1.6]">
                        {descriptionBefore}
                        <strong className="font-extrabold text-heading">
                            {companyName}
                        </strong>
                        {descriptionAfter}
                    </p>
                </Reveal>

                {/* Company signature */}
                <Reveal
                    delay={0.35}
                    className="mt-12 w-full max-w-md sm:mt-16 lg:mt-24"
                >
                    <div className="border-t border-brand-forest/15 pt-4">
                        <p className="font-heading text-[0.65rem] leading-relaxed font-semibold tracking-[0.16em] text-heading sm:text-xs lg:text-sm">
                            {signature}
                        </p>
                    </div>
                </Reveal>

            </div>
        </Section>
    );
}