import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import GlowEyebrow from "@/components/ui/Heading/GlowingEyebrow";
import { GrowLine, Stagger, StaggerItem } from "@/components/ui/Motion";
import { cn } from "@/lib/utils";

interface BreadcrumbLink {
    label: string;
    href?: string;
}

interface PageHeroProps {
    eyebrow: string;
    title: string;
    /** Second line, shown in gold italic. */
    highlight?: string;
    description: string;
    image: string;
    breadcrumbs?: readonly BreadcrumbLink[];
    /** Optional buttons shown under the description. */
    children?: ReactNode;
    className?: string;
}

/** Reusable inner-page hero. Leaves room at the top for the fixed header. */
export default function PageHero({
    eyebrow,
    title,
    highlight,
    description,
    image,
    breadcrumbs,
    children,
    className,
}: PageHeroProps) {
    return (
        <section className={cn("relative isolate overflow-hidden bg-brand-forest-dark", className)}>

            {/* Background image and overlays */}

            <Image
                src={image}
                alt=""
                fill
                priority
                sizes="100vw"
                className="-z-20 object-cover object-right"
            />
            <div aria-hidden="true" className="hero-overlay absolute inset-0 -z-10" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-brand-forest-dark/40 lg:bg-transparent" />
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-linear-to-t from-brand-forest-dark/60 via-transparent to-transparent"
            />

            <div className="content-area relative pb-16 pt-32 sm:pt-36 md:pb-24 lg:pb-28 lg:pt-44">
                <Stagger stagger={0.1} className="flex max-w-3xl flex-col items-start gap-5 lg:gap-6">

                    {breadcrumbs?.length ? (
                        <StaggerItem>
                            <nav aria-label="Breadcrumb">
                                <ol className="flex flex-wrap items-center gap-2 font-body text-sm">
                                    {breadcrumbs.map((item, index) => {
                                        const isLast = index === breadcrumbs.length - 1;

                                        return (
                                            <li key={item.label} className="flex items-center gap-2">
                                                {item.href && !isLast ? (
                                                    <Link
                                                        href={item.href}
                                                        className="text-brand-ivory/70 transition-colors duration-300 hover:text-brand-gold"
                                                    >
                                                        {item.label}
                                                    </Link>
                                                ) : (
                                                    <span aria-current="page" className="font-semibold text-brand-gold">
                                                        {item.label}
                                                    </span>
                                                )}
                                                {!isLast ? (
                                                    <span aria-hidden="true" className="text-brand-gold">
                                                        /
                                                    </span>
                                                ) : null}
                                            </li>
                                        );
                                    })}
                                </ol>
                            </nav>
                        </StaggerItem>
                    ) : null}

                    <StaggerItem>
                        <GlowEyebrow tone="gold" surface="dark">
                            {eyebrow}
                        </GlowEyebrow>
                    </StaggerItem>

                    <StaggerItem>
                        <h1 className="font-heading text-4xl font-bold leading-tight text-brand-white sm:text-5xl lg:text-6xl">
                            <span className="block">{title}</span>
                            {highlight ? <span className="block italic text-brand-gold">{highlight}</span> : null}
                        </h1>
                    </StaggerItem>

                    <StaggerItem>
                        <GrowLine className="h-0.5 w-20 bg-brand-orange" delay={0.3} />
                    </StaggerItem>

                    <StaggerItem>
                        <p className="max-w-xl font-body text-sm leading-relaxed text-brand-ivory/90 md:text-base">
                            {description}
                        </p>
                    </StaggerItem>

                    {children ? (
                        <StaggerItem className="flex flex-wrap items-center gap-3 pt-2 sm:gap-4">{children}</StaggerItem>
                    ) : null}
                </Stagger>
            </div>
        </section>
    );
}
