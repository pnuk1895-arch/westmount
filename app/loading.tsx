"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Mountain } from "lucide-react";
import Image from "next/image";
import { EASE_OUT } from "@/lib/animation";

interface LoadingScreenProps {
    logoSrc?: string;
}

// Mirrors the "Our Process" section of the site

const steps = [
    "Identifying prime locations",
    "Planning well-structured layouts",
    "Developing quality infrastructure",
    "Delivering lasting value",
] as const;

export default function LoadingScreen({ logoSrc = "/images/logo/logo_symbol.png" }: LoadingScreenProps) {
    const reduceMotion = useReducedMotion() === true;
    const [step, setStep] = useState(0);

    useEffect(() => {
        if (reduceMotion) return;

        const timer = window.setInterval(() => {
            setStep((current) => (current + 1) % steps.length);
        }, 1600);

        return () => window.clearInterval(timer);
    }, [reduceMotion]);

    return (
        <main
            role="status"
            aria-live="polite"
            className="brand-gradient relative isolate flex min-h-dvh flex-col items-center justify-center gap-8 overflow-hidden px-4 text-center"
        >
            {/* Decorative glows and landscape watermark */}

            <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-brand-orange/15 blur-3xl"
            />
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 -left-24 -z-10 size-96 rounded-full bg-brand-gold/10 blur-3xl"
            />
            <Mountain
                aria-hidden="true"
                strokeWidth={0.75}
                className="pointer-events-none absolute -bottom-10 left-1/2 -z-10 size-96 -translate-x-1/2 text-brand-gold/5"
            />

            {/* Logo with pulsing glow */}

            <motion.div
                animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 3, ease: "easeInOut", repeat: Infinity }}
                className="relative flex items-center justify-center"
            >
                <span
                    aria-hidden="true"
                    className="absolute size-32 rounded-full bg-brand-orange/20 blur-2xl animate-pulse motion-reduce:animate-none"
                />
                <Image
                    src={logoSrc}
                    alt=""
                    width={979}
                    height={744}
                    priority
                    className="relative h-20 w-auto object-contain sm:h-24"
                />
            </motion.div>

            {/* Brand name */}

            <div className="flex flex-col items-center gap-2">
                <p className="font-serif text-3xl font-bold leading-none text-brand-white sm:text-4xl">
                    WESTMOUNT
                </p>
                <p className="font-body text-xs font-semibold tracking-widest text-brand-gold sm:text-sm">
                    LAND DEVELOPERS
                </p>
            </div>

            {/* Progress line */}

            <div
                aria-hidden="true"
                className="relative h-0.5 w-48 overflow-hidden rounded-full bg-brand-gold/20 sm:w-64"
            >
                {reduceMotion ? (
                    <span className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-brand-orange" />
                ) : (
                    <motion.span
                        animate={{ x: ["-100%", "300%"] }}
                        transition={{ duration: 1.6, ease: "easeInOut", repeat: Infinity }}
                        className="absolute inset-y-0 w-1/3 rounded-full bg-linear-to-r from-transparent via-brand-orange to-transparent"
                    />
                )}
            </div>

            {/* Process step text */}

            <div aria-hidden="true" className="flex h-6 items-center justify-center">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                        key={step}
                        initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
                        transition={{ duration: 0.35, ease: EASE_OUT }}
                        className="eyebrow text-brand-ivory/80"
                    >
                        {steps[step]}
                    </motion.p>
                </AnimatePresence>
            </div>

            <span className="sr-only">Loading Westmount Land Developers</span>
        </main>
    );
}