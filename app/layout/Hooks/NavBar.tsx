import Link from "next/link";
import { cn } from "@/lib/utils";
import { defaultLinks, type NavItem } from "../Data/HeaderData";
import { usePathname } from "next/navigation";
import { useState } from "react";

interface NavbarProps {
    links?: readonly NavItem[];
    className?: string;
}

export default function Navbar({
    links = defaultLinks,
    className,
}: NavbarProps) {
    const [isActive, setIsActive]= useState(false)
    const pathname= usePathname();

    return (
        <nav
            aria-label="Main navigation"
            className={cn("hidden xl:block", className)}
        >
            <ul className="flex items-center gap-1 2xl:gap-3">

             {links.map((link, index) => {

                  const IsActive=pathname === link.href

                    return (
                        <li key={`${link.label}-${index}`}>

                            <Link
                                href={link.href}
                                aria-current={isActive ? "page" : undefined}
                                className={cn(
                                    "group/nav relative inline-flex items-center",
                                    "rounded-md px-2.5 py-3",
                                    "font-body text-xs font-bold",
                                    "uppercase tracking-wide whitespace-nowrap",
                                    "transition-colors duration-300",

                                    IsActive
                                        ? "bg-brand-white/10 text-brand-gold"
                                        : cn(
                                            "text-brand-white/90",
                                            "hover:bg-brand-white/5",
                                            "hover:text-brand-gold"
                                        )
                                )}
                            >
                                {link.label}

                                {/* Animated Underline */}

                                <span
                                    aria-hidden="true"
                                    className={cn(
                                        "absolute inset-x-3 bottom-1",
                                        "h-px origin-left bg-brand-gold",
                                        "scale-x-0",
                                        "transition-transform duration-300",
                                        "group-hover/nav:scale-x-100",
                                        "group-focus-visible/nav:scale-x-100",
                                        "motion-reduce:transition-none"
                                    )}
                                />

                            </Link>

                        </li>
                    );
                })}

            </ul>
        </nav>
    );
}