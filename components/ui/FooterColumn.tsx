import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { FooterLink } from "@/app/layout/Data/FooterData";

interface FooterColumnProps {
    title: string;
    links?: FooterLink[];
    children?: ReactNode;
    className?: string;
}

export default function FooterColumn({ title, links, children, className }: FooterColumnProps) {
    return (
        <div className={cn("flex flex-col gap-4", className)}>
            <h3 className="eyebrow font-body text-brand-gold">{title}</h3>
            {links ? (
                <ul className="flex flex-col gap-2.5">
                    {links.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className="text-sm text-footer-foreground/80 transition-colors duration-300 hover:text-brand-orange"
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : null}
            {children}
        </div>
    );
}
