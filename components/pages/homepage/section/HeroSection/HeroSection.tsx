"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Compass } from "lucide-react";
import Image from "next/image";
import ActionButton from "@/components/ui/ActionButton";
import { cn } from "@/lib/utils";
import { heroSlides, type HeroSlide } from "./data/data";

interface HeroSectionProps {
    slides?: readonly HeroSlide[];
    className?: string;
}

export default function HeroSection({ slides = heroSlides, className }: HeroSectionProps) {
    const [active, setActive] = useState(0);
    const reduceMotion = useReducedMotion() === true;
    const data = slides.length ? slides : heroSlides;
    const current = active % data.length;
    const slide = data[current];
    const changeSlide = (direction: number) => {
        setActive((index) => (index % data.length + direction + data.length) % data.length);
    };

    return (
        <section
            aria-label="Westmount introduction"
            aria-roledescription="carousel"
            className={cn("relative isolate overflow-hidden bg-brand-forest-dark", className)}>
            {/* Static local images, controlled by manual slide selection. */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
                {data.map((item, index) => (
                    <motion.div key={item.id}
                        initial={false}
                        animate={{
                            opacity: current === index ? 1 : 0,
                            scale: reduceMotion || current === index ? 1 : 1.04,
                        }}
                        transition={{ duration: reduceMotion ? 0 : 0.75, ease: "easeInOut" }}
                        className="absolute inset-0">
                        <Image src={item.image} alt="" fill sizes="100vw"
                            loading={index === 0 ? "eager" : "lazy"}
                            fetchPriority={index === 0 ? "high" : "auto"}
                            className="object-cover object-right" />
                    </motion.div>
                ))}
            </div>

            {/* Independent overlays preserve image clarity on the right. */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hero-overlay" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-brand-forest-dark/65 via-transparent to-brand-forest-dark/25" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-brand-forest-dark/30 lg:bg-transparent" />

            <div className="content-area relative flex min-h-144 flex-col justify-between gap-6 pb-5 pt-24 sm:pt-28 lg:min-h-160 lg:pb-8 lg:pt-32 xl:min-h-176">
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-1 items-center py-2 lg:py-4">
                    <AnimatePresence initial={false} mode="wait">
                        <motion.div key={slide.id}
                            initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
                            transition={{ duration: reduceMotion ? 0 : 0.32, ease: "easeOut" }}
                            className="w-full max-w-3xl">
                            <div className="inline-flex max-w-full items-center gap-2.5 rounded-sm border border-brand-gold/70 bg-brand-forest-dark/25 px-3 py-2.5 text-brand-gold sm:px-4">
                                <Compass aria-hidden="true" className="size-4 shrink-0 sm:size-5" strokeWidth={1.5} />
                                <span className="eyebrow leading-snug">{slide.eyebrow}</span>
                            </div>

                            <h1 className={cn(
                                "hero-heading font-serif font-semibold text-brand-ivory",
                                "mt-4 text-4xl sm:text-5xl md:text-6xl xl:text-7xl",
                                "leading-tight lg:mt-5"
                            )}>
                                <span className="block">{slide.heading[0]}</span>
                                <span className="block">{slide.heading[1]}</span>
                                <span className="block italic text-brand-gold">{slide.heading[2]}</span>
                            </h1>

                            <p className="mt-3 max-w-xl font-body text-sm leading-relaxed text-brand-white/95 sm:text-base lg:mt-4 lg:text-lg">
                                {slide.description}
                            </p>

                            <div className="mt-5 flex flex-wrap items-center gap-3 lg:mt-6">
                                <ActionButton href="#projects" className="w-full sm:w-auto">
                                    Explore Our Projects
                                </ActionButton>
                                <ActionButton href="#about" variant="outline" className="w-full sm:w-auto">
                                    Our Approach
                                </ActionButton>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </motion.div>

                {data.length > 1 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-white/10 pt-2 sm:gap-4 lg:pt-4">
                        <div role="group" aria-label="Choose hero slide" className="flex flex-wrap items-center gap-2 sm:gap-3">
                            {data.map((item, index) => (
                                <button key={item.id} type="button" aria-pressed={index === current}
                                    aria-label={`Slide ${index + 1}: ${item.eyebrow}`}
                                    onClick={() => setActive(index)}
                                    className={cn(
                                        "group flex min-h-11 items-center gap-1.5 font-body text-xs font-bold tabular-nums",
                                        "transition-colors hover:text-brand-gold sm:gap-2 sm:text-sm",
                                        index === current ? "text-brand-gold" : "text-brand-white/65"
                                    )}>
                                    {String(index + 1).padStart(2, "0")}
                                    <span aria-hidden="true" className={cn(
                                        "h-0.5 rounded-full transition-all duration-300 motion-reduce:transition-none",
                                        index === current ? "w-7 bg-brand-gold sm:w-10" : "w-3 bg-brand-white/25 sm:w-5"
                                    )} />
                                </button>
                            ))}
                        </div>
                        <div className="ml-auto flex items-center gap-2">
                            {([
                                { direction: -1, label: "Previous slide", Icon: ChevronLeft },
                                { direction: 1, label: "Next slide", Icon: ChevronRight },
                            ] as const).map(({ direction, label, Icon }) => (
                                <motion.button key={label} type="button" aria-label={label}
                                    onClick={() => changeSlide(direction)}
                                    whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                                    className="flex size-11 items-center justify-center rounded-sm border border-brand-white/40 bg-brand-forest-dark/60 text-brand-white transition-colors duration-300 hover:border-brand-gold hover:bg-brand-forest-light sm:size-12">
                                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.6} />
                                </motion.button>
                            ))}
                        </div>
                        <span className="sr-only" aria-live="polite">Slide {current + 1} of {data.length}: {slide.eyebrow}</span>
                    </div>
                )}
            </div>
        </section>
    );
}