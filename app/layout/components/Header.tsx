"use client";

import { useEffect, useState } from "react";
import {
    motion,
    useScroll,
    useMotionValueEvent,
    useReducedMotion,
} from "motion/react";

import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import ActionButton from "@/components/ui/Button/ActionButton";

import Navbar from "../Hooks/NavBar";
import MenuBar from "../Hooks/Menubar";
import { defaultLinks, type NavItem } from "../Data/HeaderData";

interface HeaderProps {
    className?: string;
    links?: readonly NavItem[];
    logoSrc?: string;
}

const SCROLL_THRESHOLD = 24;

export default function Header({
    className,
    links = defaultLinks,
    logoSrc = "/images/logo/logo_symbol.png",
}: HeaderProps) {

    const [menuOpen, setMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [scrollDown, setScrollDown] = useState(false);

    const reduceMotion = useReducedMotion() === true;

    const { scrollY } = useScroll();

    // Detect scroll position and direction

    useMotionValueEvent(scrollY, "change", (current) => {

        const previous = scrollY.getPrevious() ?? current;

        setIsScrolled(current > SCROLL_THRESHOLD);

        if (current <= SCROLL_THRESHOLD) {
            setScrollDown(false);
            return;
        }

        if (current !== previous) {
            setScrollDown(current > previous);
        }
    });

    // Handle restored scroll position on page refresh

    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            const scrolled = window.scrollY > SCROLL_THRESHOLD;

            setIsScrolled(scrolled);
            setScrollDown(scrolled);
        });

        return () => cancelAnimationFrame(frame);
    }, []);

    const showDarkBackground = isScrolled || menuOpen;

    return (
        <>
            {/* Actual Home scroll target */}

            <div
                id="site-header"
                aria-hidden="true"
                className="h-0"
            />

            <motion.header
                initial={
                    reduceMotion
                        ? false
                        : { opacity: 0, y: -10 }
                }

                animate={{
                    opacity: 1,
                    y: 0,
                }}

                transition={{
                    duration: reduceMotion ? 0 : 0.45,
                    ease: "easeOut",
                }}

                className={cn(
                    "fixed inset-x-0 top-0 z-50",
                    "isolate",
                    className
                )}
            >

                {/* Original Transparent Gradient */}

                <motion.div
                    aria-hidden="true"
                    initial={false}
                    animate={{
                        opacity: showDarkBackground ? 0 : 1,
                    }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.4,
                    }}
                    className={cn(
                        "pointer-events-none",
                        "absolute inset-0 -z-10",
                        "bg-linear-to-b",
                        "from-brand-forest-dark/90",
                        "to-transparent"
                    )}
                />

                {/* Solid Background After Scroll */}

                <motion.div
                    aria-hidden="true"
                    initial={false}
                    animate={{
                        opacity: showDarkBackground ? 1 : 0,
                    }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.4,
                        ease: "easeInOut",
                    }}
                    className={cn(
                        "pointer-events-none",
                        "absolute inset-0 -z-10",
                        "bg-brand-forest-dark",
                        "shadow-premium"
                    )}
                />

                {/* Header Content */}

                <div
                    className={cn(
                        "content-area relative",
                        "flex min-h-20 items-center justify-between",
                        "gap-2 py-3 sm:gap-3",
                        "lg:min-h-24 lg:gap-5"
                    )}
                >

                    {/* Brand Logo */}

                    <Link
                        href="#site-header"
                        aria-label="Westmount Land Developers home"
                        onClick={() => setMenuOpen(false)}
                        className={cn(
                            "flex shrink-0 items-center",
                            "gap-2 sm:gap-3"
                        )}
                    >

                        <Image
                            src={logoSrc}
                            alt=""
                            width={979}
                            height={744}
                            className={cn(
                                "h-9 w-auto object-contain",
                                "sm:h-12 xl:h-14"
                            )}
                        />

                        <span className="flex flex-col">

                            <span
                                className={cn(
                                    "font-serif font-bold leading-none",
                                    "text-lg sm:text-2xl xl:text-3xl",
                                    "text-brand-white"
                                )}
                            >
                                WESTMOUNT
                            </span>

                            <span
                                className={cn(
                                    "mt-1 font-body text-xs",
                                    "font-semibold tracking-wider",
                                    "text-brand-gold"
                                )}
                            >
                                LAND DEVELOPERS
                            </span>

                        </span>

                    </Link>

                    {/* Desktop Navigation */}

                    <Navbar links={links} />

                    {/* Header Actions */}

                    <div className="flex shrink-0 items-center gap-2">

                        <ActionButton
                            href="#contact"
                            onClick={() => setMenuOpen(false)}
                            className={cn(
                                "hidden sm:inline-flex",
                                "px-4 py-3 xl:px-5"
                            )}
                        >
                            Enquire Now
                        </ActionButton>

                        <MenuBar
                            menuOpen={menuOpen}
                            setMenuOpen={setMenuOpen}
                            links={links}
                            logoSrc={logoSrc}
                        />

                    </div>

                </div>

                {/* Animated Bottom Border */}

                <div
                    aria-hidden="true"
                    className={cn(
                        "pointer-events-none",
                        "absolute inset-x-0 bottom-0",
                        "h-0.5"
                    )}
                >

                    {/* Subtle Base Border */}

                    <motion.span
                        initial={false}
                        animate={{
                            opacity: showDarkBackground ? 1 : 0,
                        }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.3,
                        }}
                        className={cn(
                            "absolute inset-0",
                            "bg-brand-gold/15"
                        )}
                    />

                    {/* Directional Glowing Line */}

                    <motion.span
                        initial={false}

                        animate={{
                            scaleX: isScrolled && scrollDown ? 1 : 0,
                        }}

                        transition={{
                            duration: reduceMotion ? 0 : 0.8,
                            ease: [0.22, 1, 0.36, 1],
                        }}

                        className={cn(
                            "absolute inset-0 origin-left",

                            "bg-linear-to-r",
                            "from-brand-gold",
                            "via-brand-orange",
                            "to-brand-orange-light",

                            "shadow-sm shadow-brand-orange/50"
                        )}
                    >

                        {/* Glowing Leading Edge */}

                        <span
                            className={cn(
                                "absolute inset-y-0 right-0",
                                "w-16",
                                "bg-linear-to-r",
                                "from-transparent",
                                "to-brand-white/80",
                                "blur-sm"
                            )}
                        />

                    </motion.span>

                </div>

            </motion.header>
        </>
    );
}