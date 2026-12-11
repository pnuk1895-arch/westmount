import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import HoverLift from "@/components/ui/HoverLift";
import IconBadge from "@/components/ui/IconBadge";

interface ProjectCardProps {
    title: string;
    description: string;
    href: string;
    image: string;
    icon: LucideIcon;
    /** Zero-based position, shown as 01, 02, 03... */
    index?: number;
    ctaLabel?: string;
}

export default function ProjectCard({
    title,
    description,
    href,
    image,
    icon,
    index = 0,
    ctaLabel = "Explore Project",
}: ProjectCardProps) {
    return (
        <HoverLift lift={6}>
            <Link
                href={href}
                className="group/card relative isolate flex aspect-4/5 flex-col justify-between overflow-hidden rounded-sm border border-brand-gold/30 transition-all duration-300 hover:border-brand-orange hover:shadow-premium"
            >
                {/* Background image */}

                <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="-z-20 object-cover transition-transform duration-700 motion-safe:group-hover/card:scale-110"
                />

                {/* Overlays */}

                <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-linear-to-t from-brand-forest-dark via-brand-forest-dark/60 to-brand-forest-dark/10"
                />
                <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-brand-forest-dark/0 transition-colors duration-500 group-hover/card:bg-brand-forest-dark/30"
                />

                {/* Top accent bar draws in on hover */}

                <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-orange transition-transform duration-500 group-hover/card:scale-x-100 motion-reduce:transition-none"
                />

                {/* Top: icon + index */}

                <div className="flex items-start justify-between p-5 md:p-6">
                    <IconBadge icon={icon} tone="dark" shape="square" className="backdrop-blur-sm" />
                    <span
                        aria-hidden="true"
                        className="font-body text-sm font-bold tabular-nums tracking-widest text-brand-gold transition-colors duration-300 group-hover/card:text-brand-orange-light"
                    >
                        {String(index + 1).padStart(2, "0")}
                    </span>
                </div>

                {/* Bottom: content */}

                <div className="flex flex-col gap-4 p-5 md:p-6">
                    <h3 className="font-heading text-xl font-semibold uppercase leading-snug tracking-wide text-brand-white md:text-2xl">
                        {title}
                    </h3>

                    <p className="border-t border-brand-white/20 pt-4 text-sm text-brand-ivory/85 md:text-base">
                        {description}
                    </p>

                    <span className="inline-flex items-center gap-2 font-body text-sm font-bold uppercase tracking-widest text-brand-gold transition-colors duration-300 group-hover/card:text-brand-orange-light">
                        {ctaLabel}
                        <ArrowUpRight
                            aria-hidden="true"
                            className="size-4 transition-transform duration-300 motion-safe:group-hover/card:-translate-y-0.5 motion-safe:group-hover/card:translate-x-0.5"
                        />
                    </span>
                </div>
            </Link>
        </HoverLift>
    );
}