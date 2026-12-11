"use client";

import { useEffect, useId, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

import {
    AnimatePresence,
    motion,
    useReducedMotion,
} from "motion/react";

import {
    Menu,
    X,
    Phone,
    Mail,
    MapPin,
    ArrowUpRight,
    type LucideIcon,
} from "lucide-react";

import Image from "next/image";
import Link from "next/link";

import ActionButton from "@/components/ui/Button/ActionButton";
import { EASE_OUT } from "@/lib/animation";
import { cn } from "@/lib/utils";

import { defaultLinks, type NavItem } from "../Data/HeaderData";

interface MenuBarProps {
    menuOpen: boolean;
    setMenuOpen: (value: boolean) => void;
    links?: readonly NavItem[];
    logoSrc?: string;
}

interface ContactRowData {
    icon: LucideIcon;
    label: string;
    value: string;
    href?: string;
}

// Contact details shown inside the drawer

const PHONE_NUMBER = "+91 98765 43210";
const PHONE_LINK = "tel:+919876543210";

const contactRows: readonly ContactRowData[] = [
    {
        icon: Phone,
        label: "Call us",
        value: PHONE_NUMBER,
        href: PHONE_LINK,
    },
    {
        icon: Mail,
        label: "Email us",
        value: "info@westmountlanddevelopers.com",
        href: "mailto:info@westmountlanddevelopers.com",
    },
    {
        icon: MapPin,
        label: "Visit us",
        value: "Bengaluru, Karnataka, India",
    },
];

// True only in the browser, so the drawer portal never runs on the server

const subscribeToNothing = () => () => { };

// Small gold section label

function DrawerLabel({ children }: { children: string }) {
    return (
        <p
            className={cn(
                "flex items-center gap-3",
                "font-body text-xs font-semibold uppercase tracking-widest",
                "text-brand-gold"
            )}
        >
            {children}
        </p>
    );
}

// One contact line (icon + label + value)

function ContactRow({
    icon: Icon,
    label,
    value,
    href,
    onNavigate,
}: ContactRowData & { onNavigate: () => void }) {

    const content = (
        <>
            <Icon
                aria-hidden="true"
                strokeWidth={1.5}
                className="mt-0.5 size-5 shrink-0 text-brand-orange"
            />

            <span className="min-w-0 flex-1">

                <span className="block font-body text-xs text-brand-white/50">
                    {label}
                </span>

                <span
                    className={cn(
                        "block wrap-break-word font-body text-sm font-semibold",
                        "text-brand-white transition-colors duration-300",
                        href && "group-hover/contact:text-brand-gold"
                    )}
                >
                    {value}
                </span>

            </span>
        </>
    );

    if (!href) {
        return <li className="flex items-start gap-3">{content}</li>;
    }

    return (
        <li>
            <a
                href={href}
                onClick={onNavigate}
                className="group/contact flex items-start gap-3"
            >
                {content}
            </a>
        </li>
    );
}

export default function MenuBar({
    menuOpen,
    setMenuOpen,
    links = defaultLinks,
    logoSrc = "/images/logo/logo_symbol.png",
}: MenuBarProps) {

    const reduceMotion = useReducedMotion() === true;

    const menuId = useId();

    const buttonRef = useRef<HTMLButtonElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);

    const isClient = useSyncExternalStore(
        subscribeToNothing,
        () => true,
        () => false
    );

    const closeMenu = () => setMenuOpen(false);

    // Escape key, responsive handling, scroll lock and focus

    useEffect(() => {

        if (!menuOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {

            if (event.key === "Escape") {
                setMenuOpen(false);
                buttonRef.current?.focus();
            }
        };

        const desktopQuery = window.matchMedia(
            "(min-width: 80rem)"
        );

        const handleResize = () => {
            if (desktopQuery.matches) {
                setMenuOpen(false);
            }
        };

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        closeRef.current?.focus();

        window.addEventListener("keydown", handleKeyDown);

        desktopQuery.addEventListener(
            "change",
            handleResize
        );

        return () => {

            document.body.style.overflow = previousOverflow;

            window.removeEventListener(
                "keydown",
                handleKeyDown
            );

            desktopQuery.removeEventListener(
                "change",
                handleResize
            );
        };

    }, [menuOpen, setMenuOpen]);

    const drawer = (
        <AnimatePresence initial={false}>

            {menuOpen && (

                <div className="fixed inset-0 z-60 xl:hidden">

                    {/* Backdrop */}

                    <motion.button
                        type="button"
                        aria-label="Close navigation"
                        tabIndex={-1}

                        onClick={closeMenu}

                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}

                        transition={{
                            duration: reduceMotion ? 0 : 0.3,
                        }}

                        className="absolute inset-0 size-full cursor-default bg-brand-charcoal/70 backdrop-blur-sm"
                    />

                    {/* Side Drawer */}

                    <motion.aside
                        id={menuId}
                        role="dialog"
                        aria-modal="true"
                        aria-label="Mobile navigation"

                        initial={{ x: reduceMotion ? 0 : "100%", opacity: reduceMotion ? 0 : 1 }}

                        animate={{
                            x: 0,
                            opacity: 1,

                            transition: {
                                duration: reduceMotion ? 0 : 0.45,
                                ease: EASE_OUT,
                            },
                        }}

                        exit={{
                            x: reduceMotion ? 0 : "100%",
                            opacity: reduceMotion ? 0 : 1,

                            transition: {
                                duration: reduceMotion ? 0 : 0.3,
                                ease: "easeIn",
                            },
                        }}

                        className={cn(
                            "absolute inset-y-0 right-0",
                            "flex h-dvh w-full max-w-sm flex-col",
                            "isolate overflow-hidden",
                            "border-l border-brand-gold/30",
                            "bg-brand-forest-dark",
                            "shadow-premium"
                        )}
                    >

                        {/* Orange top edge and soft glow */}

                        <span
                            aria-hidden="true"
                            className="absolute inset-x-0 top-0 h-1 bg-brand-orange"
                        />

                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-24 top-24 -z-10 size-72 rounded-full bg-brand-forest-light/50 blur-3xl"
                        />

                        {/* Top bar: logo + close */}

                        <div className="flex shrink-0 items-center justify-between gap-3 px-6 pb-5 pt-7">

                            <Link
                                href="#site-header"
                                aria-label="Westmount Land Developers home"
                                onClick={closeMenu}
                                className="flex min-w-0 items-center gap-3"
                            >

                                <Image
                                    src={logoSrc}
                                    alt=""
                                    width={979}
                                    height={744}
                                    className="h-10 w-auto shrink-0 object-contain"
                                />

                                <span className="flex flex-col">

                                    <span className="font-heading text-lg font-bold leading-none tracking-wide text-brand-white">
                                        WESTMOUNT
                                    </span>

                                    <span className="mt-1.5 font-body text-xs font-semibold tracking-widest text-brand-gold">
                                        LAND DEVELOPERS
                                    </span>

                                </span>

                            </Link>

                            <motion.button
                                ref={closeRef}
                                type="button"
                                aria-label="Close navigation"

                                onClick={() => {
                                    closeMenu();
                                    buttonRef.current?.focus();
                                }}

                                whileTap={
                                    reduceMotion
                                        ? undefined
                                        : { scale: 0.92 }
                                }

                                className={cn(
                                    "flex size-11 shrink-0 items-center justify-center",
                                    "rounded-sm ",
                                    "text-brand-white",
                                    "transition-colors duration-300",
                                    "hover:border-brand-orange hover:bg-brand-orange hover:text-brand-charcoal"
                                )}
                            >
                                <X aria-hidden="true" className="size-5" />
                            </motion.button>

                        </div>

                        {/* Gold hairline */}

                        <span
                            aria-hidden="true"
                            className="block h-px shrink-0 bg-linear-to-r from-transparent via-brand-gold/60 to-transparent"
                        />

                        {/* Scrollable content */}

                        <div className="relative flex-1 overflow-y-auto overscroll-contain px-6 py-6">

                            {/* Navigation */}

                            <nav aria-label="Mobile navigation links">

                                <ul className=" divide-y divide-brand-white/10 border-b border-brand-white/10">

                                    {links.map((link, index) => (
                                        <motion.li
                                            key={`${link.label}-${index}`}

                                            initial={{
                                                opacity: 0,
                                                x: reduceMotion ? 0 : 20,
                                            }}

                                            animate={{
                                                opacity: 1,
                                                x: 0,
                                            }}

                                            transition={{
                                                duration: reduceMotion ? 0 : 0.4,
                                                delay: reduceMotion ? 0 : 0.15 + index * 0.05,
                                                ease: EASE_OUT,
                                            }}
                                        >

                                            <Link
                                                href={link.href}
                                                onClick={closeMenu}
                                                className="group/mobile relative flex items-center gap-4 py-3.5 pl-4"
                                            >

                                                {/* Orange side bar */}

                                                <span
                                                    aria-hidden="true"
                                                    className={cn(
                                                        "absolute inset-y-3 left-0 w-0.5 bg-brand-orange",
                                                        "origin-center scale-y-0",
                                                        "transition-transform duration-300",
                                                        "group-hover/mobile:scale-y-100",
                                                        "group-focus-visible/mobile:scale-y-100",
                                                        "motion-reduce:transition-none"
                                                    )}
                                                />

                                                <span
                                                    aria-hidden="true"
                                                    className="font-body text-xs font-bold tabular-nums tracking-widest text-brand-gold/70 transition-colors duration-300 group-hover/mobile:text-brand-orange"
                                                >
                                                    {String(index + 1).padStart(2, "0")}
                                                </span>

                                                <span
                                                    className={cn(
                                                        "min-w-0 flex-1 font-heading text-sm font-normal ",
                                                        "text-brand-white",
                                                        "transition-all duration-300",
                                                        "group-hover/mobile:text-brand-gold",
                                                        "group-focus-visible/mobile:text-brand-gold",
                                                        "motion-safe:group-hover/mobile:translate-x-1"
                                                    )}
                                                >
                                                    {link.label}
                                                </span>

                                                <ArrowUpRight
                                                    aria-hidden="true"
                                                    className={cn(
                                                        "size-5 shrink-0 text-brand-white/30",
                                                        "transition-all duration-300",
                                                        "group-hover/mobile:text-brand-orange",
                                                        "motion-safe:group-hover/mobile:-translate-y-0.5",
                                                        "motion-safe:group-hover/mobile:translate-x-0.5"
                                                    )}
                                                />

                                            </Link>

                                        </motion.li>
                                    ))}

                                </ul>

                            </nav>

                            {/* Contact details */}

                            <motion.div
                                initial={{
                                    opacity: 0,
                                    y: reduceMotion ? 0 : 12,
                                }}

                                animate={{
                                    opacity: 1,
                                    y: 0,
                                }}

                                transition={{
                                    duration: reduceMotion ? 0 : 0.4,
                                    delay: reduceMotion ? 0 : 0.2 + links.length * 0.05,
                                }}

                                className="mt-8"
                            >

                                <DrawerLabel>Get in touch</DrawerLabel>

                                <ul className="mt-4 flex flex-col gap-4 sm:px-4">

                                    {contactRows.map(({ icon: Icon, label, value, href }) => {

                                        const content = (
                                            <>
                                                <Icon
                                                    aria-hidden="true"
                                                    strokeWidth={1.5}
                                                    className="mt-0.5 size-5 shrink-0 text-brand-orange"
                                                />

                                                <span className="min-w-0 flex-1">

                                                    <span className="block font-body text-sm text-brand-white/50">
                                                        {label}
                                                    </span>

                                                    <span
                                                        className={cn(
                                                            "block wrap-break-word font-body text-sm font-light",
                                                            "text-brand-white transition-colors duration-300",
                                                            href && "group-hover/contact:text-brand-gold"
                                                        )}
                                                    >
                                                        {value}
                                                    </span>

                                                </span>
                                            </>
                                        );

                                        return (
                                            <li key={label}>
                                                {href ? (
                                                    <a
                                                        href={href}
                                                        onClick={closeMenu}
                                                        className="group/contact flex items-start gap-3"
                                                    >
                                                        {content}
                                                    </a>
                                                ) : (
                                                    <div className="flex items-start gap-3">
                                                        {content}
                                                    </div>
                                                )}
                                            </li>
                                        );
                                    })}

                                </ul>

                            </motion.div>

                        </div>

                        {/* Pinned actions */}

                        <motion.div
                            initial={{
                                opacity: 0,
                                y: reduceMotion ? 0 : 10,
                            }}

                            animate={{
                                opacity: 1,
                                y: 0,
                            }}

                            transition={{
                                duration: reduceMotion ? 0 : 0.4,
                                delay: reduceMotion ? 0 : 0.25 + links.length * 0.05,
                            }}

                            className="shrink-0 border-t border-brand-gold/25 bg-brand-forest px-6 py-5"
                        >

                            <div className="grid grid-cols-2 gap-3 xs:grid-cols-2 ">

                                <ActionButton
                                    href="#contact"
                                    onClick={closeMenu}
                                    className="w-full gap-3 h-8"
                                >
                                    Enquire Now
                                </ActionButton>

                                <ActionButton
                                    href={PHONE_LINK}
                                    variant="outline"
                                    onClick={closeMenu}
                                    className="w-full gap-3  h-8 text-xxs text-white"
                                >
                                    Call Now
                                </ActionButton>

                            </div>

                            <p className="mt-4 text-center font-body text-xs text-brand-white/40">
                                © {new Date().getFullYear()} Westmount Land Developers
                            </p>

                        </motion.div>

                    </motion.aside>

                </div>

            )}

        </AnimatePresence>
    );

    return (
        <div className="xl:hidden">

            {/* Animated menu toggle */}

            <motion.button
                ref={buttonRef}
                type="button"

                aria-label={
                    menuOpen
                        ? "Close navigation"
                        : "Open navigation"
                }

                aria-expanded={menuOpen}
                aria-controls={menuOpen ? menuId : undefined}
                aria-haspopup="dialog"

                onClick={() => setMenuOpen(!menuOpen)}

                whileTap={
                    reduceMotion
                        ? undefined
                        : { scale: 0.92 }
                }

                className={cn(
                    "relative isolate overflow-hidden",
                    "flex size-11 shrink-0",
                    "items-center justify-center",

                    "rounded-sm",
                    "transition-colors duration-300",

                    menuOpen
                        ? "border-none bg-brand-orange text-brand-charcoal"
                        : cn(
                            "text-brand-white",
                            "hover:border-brand-gold",
                            "hover:bg-brand-forest-light"
                        )
                )}
            >

                <AnimatePresence initial={false} mode="wait">

                    <motion.span
                        key={menuOpen ? "close" : "menu"}

                        initial={{
                            opacity: 0,
                            rotate: reduceMotion ? 0 : -45,
                            scale: reduceMotion ? 1 : 0.8,
                        }}

                        animate={{
                            opacity: 1,
                            rotate: 0,
                            scale: 1,
                        }}

                        exit={{
                            opacity: 0,
                            rotate: reduceMotion ? 0 : 45,
                            scale: reduceMotion ? 1 : 0.8,
                        }}

                        transition={{
                            duration: reduceMotion ? 0 : 0.15,
                        }}
                    >

                        {menuOpen ? (
                            <X aria-hidden="true" className="size-5" /> 
                        ) : (
                            <Menu aria-hidden="true" className="size-6" />
                        )}

                    </motion.span>

                </AnimatePresence>

            </motion.button>

            {/* Side drawer is portaled to <body> so the fixed header's
                stacking context and transforms can't clip it */}

            {isClient ? createPortal(drawer, document.body) : null}

        </div>
    );
}