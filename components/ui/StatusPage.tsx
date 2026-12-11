import type { ReactNode } from "react";
import GlowEyebrow from "@/components/ui/Heading/GlowingEyebrow";
import { Reveal } from "@/components/ui/Motion";

interface StatusPageProps {
    /** Big number shown in gold, e.g. "404". */
    code: string;
    eyebrow: string;
    title: string;
    description: string;
    /** Buttons or links. */
    children?: ReactNode;
    footnote?: string;
}

/** Full-screen branded message page. Used by not-found and error pages. */
export default function StatusPage({ code, eyebrow, title, description, children, footnote }: StatusPageProps) {
    return (
        <main className="brand-gradient relative isolate flex min-h-dvh items-center justify-center overflow-hidden px-4 py-32 text-center">

            {/* Decorative glows */}

            <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-brand-orange/15 blur-3xl"
            />
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 -left-24 -z-10 size-96 rounded-full bg-brand-gold/10 blur-3xl"
            />

            <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6">

                <Reveal direction="down">
                    <GlowEyebrow tone="gold" surface="dark">{eyebrow}</GlowEyebrow>
                </Reveal>

                <Reveal direction="scale" delay={0.1}>
                    <p
                        aria-hidden="true"
                        className="gold-gradient-text font-serif text-8xl font-bold leading-none md:text-9xl"
                    >
                        {code}
                    </p>
                </Reveal>

                <Reveal delay={0.2}>
                    <h1 className="font-serif text-3xl font-semibold leading-tight text-brand-white md:text-5xl">
                        {title}
                    </h1>
                </Reveal>

                <Reveal delay={0.3}>
                    <p className="max-w-xl font-body text-sm leading-relaxed text-brand-ivory/85 md:text-base">
                        {description}
                    </p>
                </Reveal>

                {children ? (
                    <Reveal delay={0.4} className="flex flex-wrap items-center justify-center gap-3 pt-2 sm:gap-4">
                        {children}
                    </Reveal>
                ) : null}

                {footnote ? (
                    <Reveal delay={0.5}>
                        <p className="font-body text-xs text-brand-white/40">{footnote}</p>
                    </Reveal>
                ) : null}
            </div>
        </main>
    );
}