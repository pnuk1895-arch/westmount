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
    Home,
    Building2,
    Layers3,
    MapPin,
    ChartNoAxesCombined,
    Phone,
    Mail,
    ArrowUpRight,
    Compass,
    type LucideIcon,
} from "lucide-react";

import Image from "next/image";
import Link from "next/link";

import ActionButton from "@/components/ui/ActionButton";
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

// Navigation icons

const navigationIcons: Record<string, LucideIcon> = {
    home: Home,
    about: Building2,
    "about us": Building2,
    projects: Layers3,
    "land development": MapPin,
    investors: ChartNoAxesCombined,
    contact: Phone,
};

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

// Small gold section label with a fading line

function DrawerLabel({ children }: { children: string }) {
    return (
        <p
            className={cn(
                "eyebrow flex items-center gap-3",
                "mb-2 px-2 text-brand-gold"
            )}
        >
            {children}

            <span
                aria-hidden="true"
                className={cn(
                    "h-px flex-1",
                    "bg-linear-to-r",
                    "from-brand-gold/50",
                    "to-transparent"
                )}
            />
        </p>
    );
}

// One contact line (icon tile + label + value)

function ContactRow({
    icon: Icon,
    label,
    value,
    href,
    onNavigate,
}: ContactRowData & { onNavigate: () => void }) {

    const content = (
        <>
            <span
                className={cn(
                    "flex size-10 shrink-0 items-center justify-center",
                    "rounded-md border border-brand-gold/25",
                    "bg-brand-forest-dark/50",

                    "transition-colors duration-300",
                    "group-hover/contact:border-brand-gold",
                    "group-hover/contact:bg-brand-forest-light"
                )}
            >
                <Icon
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-5 text-brand-gold"
                />
            </span>

            <span className="min-w-0 flex-1">

                <span className="block font-body text-xs text-brand-white/60">
                    {label}
                </span>

                <span
                    className={cn(
                        "block wrap-break-word font-body text-sm font-semibold",
                        "text-brand-white",
                        "transition-colors duration-300",
                        "group-hover/contact:text-brand-gold"
                    )}
                >
                    {value}
                </span>

            </span>
        </>
    );

    const rowClasses = cn(
        "group/contact flex items-center gap-3",
        "rounded-md px-2 py-2"
    );

    if (!href) {
        return <li className={rowClasses}>{content}</li>;
    }

    return (
        <li>
            <a href={href} onClick={onNavigate} className={rowClasses}>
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

                        className={cn(
                            "absolute inset-0 size-full",
                            "cursor-default",
                            "bg-brand-charcoal/60",
                            "backdrop-blur-sm"
                        )}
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
                                ease: [0.22, 1, 0.36, 1],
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

                            "bg-linear-to-br",
                            "from-brand-forest",
                            "to-brand-forest-dark",

                            "shadow-premium"
                        )}
                    >

                        {/* Decorative Glows */}

                        <span
                            aria-hidden="true"
                            className={cn(
                                "pointer-events-none absolute -z-10",
                                "-right-24 -top-24 size-72",
                                "rounded-full bg-brand-orange/10 blur-3xl"
                            )}
                        />

                        <span
                            aria-hidden="true"
                            className={cn(
                                "pointer-events-none absolute -z-10",
                                "-bottom-24 -left-24 size-72",
                                "rounded-full bg-brand-gold/10 blur-3xl"
                            )}
                        />

                        {/* Premium Left Accent */}

                        <span
                            aria-hidden="true"
                            className={cn(
                                "absolute inset-y-0 left-0",
                                "w-px",

                                "bg-linear-to-b",
                                "from-transparent",
                                "via-brand-gold",
                                "to-transparent"
                            )}
                        />

                        {/* Drawer Top Bar: Logo + Close */}

                        <div
                            className={cn(
                                "flex shrink-0 items-center justify-between",
                                "gap-3 px-5 py-4"
                            )}
                        >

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

                                    <span
                                        className={cn(
                                            "font-serif text-xl font-bold leading-none",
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
                                    "flex size-11 shrink-0",
                                    "items-center justify-center",

                                    "rounded-md border",
                                    "border-brand-gold/40",
                                    "bg-brand-forest-dark/40",
                                    "text-brand-white",

                                    "transition-colors duration-300",
                                    "hover:border-brand-gold",
                                    "hover:bg-brand-forest-light",
                                    "hover:text-brand-gold"
                                )}
                            >
                                <X
                                    aria-hidden="true"
                                    className="size-5"
                                />
                            </motion.button>

                        </div>

                        {/* Gold Divider */}

                        <span
                            aria-hidden="true"
                            className={cn(
                                "block h-px shrink-0",
                                "bg-linear-to-r",
                                "from-transparent",
                                "via-brand-gold/60",
                                "to-transparent"
                            )}
                        />

                        {/* Scrollable Menu Content */}

                        <div
                            className={cn(
                                "relative flex-1 overflow-y-auto",
                                "overscroll-contain",
                                "p-4 sm:p-5"
                            )}
                        >

                            {/* Navigation Links */}

                            <nav aria-label="Mobile navigation links">

                                <DrawerLabel>Explore</DrawerLabel>

                                <ul className="divide-y divide-brand-white/10">

                                    {links.map((link, index) => {

                                        const Icon =
                                            navigationIcons[
                                                link.label.toLowerCase()
                                            ] ?? Compass;

                                        return (
                                            <motion.li
                                                key={`${link.label}-${index}`}

                                                initial={{
                                                    opacity: 0,
                                                    x: reduceMotion ? 0 : 15,
                                                }}

                                                animate={{
                                                    opacity: 1,
                                                    x: 0,
                                                }}

                                                transition={{
                                                    duration: reduceMotion
                                                        ? 0
                                                        : 0.4,

                                                    delay: reduceMotion
                                                        ? 0
                                                        : 0.15 + index * 0.05,

                                                    ease: [0.22, 1, 0.36, 1],
                                                }}
                                            >

                                                <Link
                                                    href={link.href}

                                                    onClick={closeMenu}

                                                    className={cn(
                                                        "group/mobile relative isolate",
                                                        "flex items-center gap-3",
                                                        "overflow-hidden rounded-md",
                                                        "px-2 py-3",

                                                        "transition-colors duration-300",
                                                        "hover:text-brand-gold",
                                                        "focus-visible:text-brand-gold"
                                                    )}
                                                >

                                                    {/* Hover Background */}

                                                    <span
                                                        aria-hidden="true"
                                                        className={cn(
                                                            "pointer-events-none",
                                                            "absolute inset-0 -z-10",

                                                            "bg-linear-to-r",
                                                            "from-brand-forest-light/80",
                                                            "to-transparent",

                                                            "opacity-0",
                                                            "transition-opacity duration-300",
                                                            "group-hover/mobile:opacity-100",
                                                            "group-focus-visible/mobile:opacity-100"
                                                        )}
                                                    />

                                                    {/* Left Accent Line */}

                                                    <span
                                                        aria-hidden="true"
                                                        className={cn(
                                                            "absolute inset-y-2 left-0",
                                                            "w-0.5 rounded-full",
                                                            "bg-brand-orange",

                                                            "origin-bottom scale-y-0",
                                                            "transition-transform duration-300",
                                                            "group-hover/mobile:scale-y-100",
                                                            "group-focus-visible/mobile:scale-y-100",
                                                            "motion-reduce:transition-none"
                                                        )}
                                                    />

                                                    {/* Icon */}

                                                    <span
                                                        className={cn(
                                                            "flex size-10 shrink-0",
                                                            "items-center justify-center",

                                                            "rounded-md border",
                                                            "border-brand-gold/25",
                                                            "bg-brand-forest-dark/50",

                                                            "transition-all duration-300",
                                                            "group-hover/mobile:border-brand-gold",
                                                            "group-hover/mobile:bg-brand-forest-light"
                                                        )}
                                                    >

                                                        <Icon
                                                            aria-hidden="true"
                                                            strokeWidth={1.5}
                                                            className={cn(
                                                                "size-5 text-brand-gold",
                                                                "transition-transform duration-300",
                                                                "motion-safe:group-hover/mobile:scale-110"
                                                            )}
                                                        />

                                                    </span>

                                                    {/* Navigation Label */}

                                                    <span
                                                        className={cn(
                                                            "min-w-0 flex-1",
                                                            "font-body text-sm font-semibold",
                                                            "text-brand-white",
                                                            "transition-colors duration-300",
                                                            "group-hover/mobile:text-brand-gold"
                                                        )}
                                                    >
                                                        {link.label}
                                                    </span>

                                                    {/* Index Number */}

                                                    <span
                                                        aria-hidden="true"
                                                        className={cn(
                                                            "font-body text-xs tabular-nums",
                                                            "text-brand-white/30",
                                                            "transition-colors duration-300",
                                                            "group-hover/mobile:text-brand-gold/70"
                                                        )}
                                                    >
                                                        {String(index + 1).padStart(2, "0")}
                                                    </span>

                                                    {/* Directional Arrow */}

                                                    <ArrowUpRight
                                                        aria-hidden="true"
                                                        className={cn(
                                                            "size-4 shrink-0",
                                                            "text-brand-gold/60",

                                                            "transition-all duration-300",
                                                            "group-hover/mobile:text-brand-gold",
                                                            "motion-safe:group-hover/mobile:translate-x-0.5",
                                                            "motion-safe:group-hover/mobile:-translate-y-0.5"
                                                        )}
                                                    />

                                                </Link>

                                            </motion.li>
                                        );
                                    })}

                                </ul>

                            </nav>

                            {/* Contact Details */}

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

                                    delay: reduceMotion
                                        ? 0
                                        : 0.2 + links.length * 0.05,
                                }}

                                className={cn(
                                    "mt-6 rounded-glass",
                                    "border border-brand-gold/20",
                                    "bg-brand-forest-dark/40",
                                    "p-3"
                                )}
                            >

                                <DrawerLabel>Get in touch</DrawerLabel>

                                <ul className="flex flex-col">

                                    {contactRows.map((row) => (
                                        <ContactRow
                                            key={row.label}
                                            {...row}
                                            onNavigate={closeMenu}
                                        />
                                    ))}

                                </ul>

                            </motion.div>

                        </div>

                        {/* Pinned Actions: Enquire + Call */}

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

                                delay: reduceMotion
                                    ? 0
                                    : 0.25 + links.length * 0.05,
                            }}

                            className={cn(
                                "shrink-0 border-t",
                                "border-brand-gold/25",
                                "bg-brand-forest-dark/60",
                                "p-4 sm:p-5"
                            )}
                        >

                            <div className="grid grid-cols-1 gap-3 xs:grid-cols-2">

                                <ActionButton
                                    href="#contact"
                                    onClick={closeMenu}
                                    className="w-full justify-between"
                                >
                                    Enquire Now
                                </ActionButton>

                                <ActionButton
                                    href={PHONE_LINK}
                                    variant="outline"
                                    onClick={closeMenu}
                                    className="w-full justify-between"
                                >
                                    Call Now
                                </ActionButton>

                            </div>

                            <p
                                className={cn(
                                    "mt-4 text-center font-body text-xs",
                                    "text-brand-white/40"
                                )}
                            >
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

            {/* Animated Menu Toggle */}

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

                    "rounded-md border",
                    "transition-colors duration-300",

                    menuOpen
                        ? cn(
                            "border-brand-gold",
                            "bg-brand-forest-light",
                            "text-brand-gold"
                        )
                        : cn(
                            "border-brand-gold/40",
                            "bg-brand-forest-dark/40",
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
                            <X
                                aria-hidden="true"
                                className="size-5"
                            />
                        ) : (
                            <Menu
                                aria-hidden="true"
                                className="size-6"
                            />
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