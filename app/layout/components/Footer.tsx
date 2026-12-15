"use client"

import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import ActionButton from "@/components/ui/Button/ActionButton";
import FooterColumn from "@/components/ui/FooterColumn";
import IconBadge from "@/components/ui/IconBadge";
import { footerContent } from "../Data/FooterData";
import { useState, useEffect, startTransition } from "react";

export default function Footer() {
    const { logo, about, quickLinks, companyLinks, contacts, legalLinks } = footerContent;
    const reduceMotion = useReducedMotion() === true;

    const [year, setYear] = useState(2026);

    useEffect(() => {
        startTransition(() => {
            setYear(new Date().getFullYear());
        });
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    };

    return (
        <footer className="relative isolate overflow-hidden bg-footer text-footer-foreground">
            {/* Decorative top line and glows */}

            <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-gold to-transparent"
            />
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-brand-orange/10 blur-3xl"
            />
            <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 -left-24 -z-10 size-96 rounded-full bg-brand-gold/10 blur-3xl"
            />

            {/* Main Footer Content */}

            <div className="content-area grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-24">

                {/* Brand */}

                <div className="flex flex-col items-start gap-6 sm:col-span-2 lg:col-span-4">
                    <Link href="/" aria-label="Westmount Land Developers home">
                        <Image src={logo} alt="Westmount Land Developers" loading="eager" width={220} height={60} />
                    </Link>

                    <p className="max-w-sm text-sm leading-relaxed text-footer-foreground/80 md:text-base">
                        {about}
                    </p>

                    <ActionButton href="/contact">Get in Touch</ActionButton>
                </div>

                {/* Links */}

                <FooterColumn title="Quick Links" links={quickLinks} className="lg:col-span-2" />
                <FooterColumn title="Company Links" links={companyLinks} className="lg:col-span-2" />

                {/* Contact */}

                <FooterColumn title="Contact Details" className="sm:col-span-2 lg:col-span-4">
                    <ul className="flex flex-col gap-5">
                        {contacts.map(({ icon, text, href }) => (
                            <li key={text} className="flex items-center gap-4">
                                <IconBadge icon={icon} tone="dark" />
                                {href ? (
                                    <a
                                        href={href}
                                        className="min-w-0 break-all text-sm text-footer-foreground/80 transition-colors duration-300 hover:text-brand-orange md:text-base"
                                    >
                                        {text}
                                    </a>
                                ) : (
                                    <span className="min-w-0 text-sm text-footer-foreground/80 md:text-base">
                                        {text}
                                    </span>
                                )}
                            </li>
                        ))}
                    </ul>
                </FooterColumn>
            </div>

            {/* Bottom Bar */}

            <div className="border-t border-brand-gold/30">
                <div className="content-area flex flex-col items-center justify-between gap-4 py-6 text-sm text-footer-foreground/70 md:flex-row">
                    <p className="text-center md:text-left">
                        © {year} Westmount Land Developers. All Rights Reserved.
                    </p>

                    <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
                        <ul className="flex items-center gap-6">
                            {legalLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="transition-colors duration-300 hover:text-brand-orange"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <motion.button
                            type="button"
                            aria-label="Back to top"
                            onClick={scrollToTop}
                            whileHover={reduceMotion ? undefined : { y: -3 }}
                            whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                            className="flex size-11 shrink-0 items-center justify-center rounded-button border border-brand-gold/50 text-brand-gold transition-colors duration-300 hover:border-brand-orange hover:bg-brand-orange hover:text-brand-charcoal"
                        >
                            <ArrowUp aria-hidden="true" className="size-5" />
                        </motion.button>
                    </div>
                </div>
            </div>
        </footer>
    );
}