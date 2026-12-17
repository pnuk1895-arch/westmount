
import Link from "next/link";
import Image from "next/image";

import {
    ArrowRight,
    MapPin,
    Ruler,
    CalendarDays,
    Star,
    type LucideIcon,
} from "lucide-react";

import {
    featuredProjectData,
    type ProjectImage,
    type FeaturedProjectData,
} from "./Data";

import { cn } from "@/lib/utils";

/* ==========================================
   PROJECT IMAGE
========================================== */

interface ProjectGalleryProps {
    image: ProjectImage;
    badge?: string;
    sizes?: string;
    className?: string;
}

function ProjectGallery({
    image,
    badge,
    sizes = "100vw",
    className,
}: ProjectGalleryProps) {
    return (
        <div
            className={cn(
                "relative isolate min-w-0 overflow-hidden",
                "aspect-video rounded-lg bg-brand-sage",
                "lg:aspect-auto lg:min-h-96",
                className
            )}
        >
            <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={sizes}
                draggable={false}
                className="object-cover object-center"
            />

            {badge && (
                <div
                    className={cn(
                        "pointer-events-none absolute z-10",
                        "top-3 left-3 sm:top-4 sm:left-4",
                        "inline-flex items-center gap-2",
                        "rounded-full bg-brand-forest",
                        "px-3 py-2 sm:px-4",
                        "font-body text-xs font-semibold",
                        "uppercase text-brand-white"
                    )}
                >
                    {badge}

                    <Star
                        aria-hidden="true"
                        className="size-4 fill-brand-gold text-brand-gold"
                    />
                </div>
            )}
        </div>
    );
}

/* ==========================================
   PROJECT FACT
========================================== */

interface ProjectFactProps {
    icon: LucideIcon;
    label: string;
    value: string;
    detail?: string;
    isStatus?: boolean;
    className?: string;
}

function ProjectFact({
    icon: Icon,
    label,
    value,
    detail,
    isStatus = false,
    className,
}: ProjectFactProps) {
    return (
        <div
            className={cn(
                "flex min-w-0 items-start gap-2",
                className
            )}
        >
            <Icon
                aria-hidden="true"
                strokeWidth={1.6}
                className="mt-0.5 size-6 shrink-0 text-brand-orange-dark"
            />

            <div className="min-w-0 font-body">
                <dt className="text-xs font-bold text-heading">
                    {label}
                </dt>

                <dd className="mt-1 text-xs leading-relaxed text-description">
                    <span
                        className={cn(
                            isStatus &&
                            "inline-block rounded-md bg-brand-sage px-2 py-1 font-medium text-brand-forest"
                        )}
                    >
                        {value}
                    </span>

                    {detail && (
                        <span className="mt-0.5 block">
                            {detail}
                        </span>
                    )}
                </dd>
            </div>
        </div>
    );
}

/* ==========================================
   PROJECT FACTS
========================================== */

function ProjectFacts({
    project,
}: {
    project: FeaturedProjectData;
}) {
    const dividerClass = cn(
        "sm:border-l sm:border-brand-gold/40 sm:pl-3",
        "lg:border-0 lg:pl-0",
        "xl:border-l xl:pl-3"
    );

    return (
        <dl
            className={cn(
                "grid grid-cols-1 gap-4",
                "sm:grid-cols-3",
                "lg:grid-cols-1",
                "xl:grid-cols-3 xl:gap-3"
            )}
        >
            <ProjectFact
                icon={MapPin}
                label="Location"
                value={project.location}
                detail={project.locationDetail}
            />

            <ProjectFact
                icon={Ruler}
                label="Plot Size"
                value={project.plotSize}
                className={dividerClass}
            />

            <ProjectFact
                icon={CalendarDays}
                label="Status"
                value={project.status}
                isStatus
                className={dividerClass}
            />
        </dl>
    );
}

/* ==========================================
   PROJECT CONTENT
========================================== */

function ProjectContent({
    project,
    reverse
}: {
    project: FeaturedProjectData;
    reverse: boolean;
}) {
    return (
        <div
            className={cn(
                "flex min-w-0 flex-col justify-center",
                "px-2 py-4 sm:px-5 sm:py-6",
                "lg:col-span-5 lg:px-5 xl:px-6 ",
                reverse ? "lg:order-2" : "lg:order-1"
            )}
        >
            {/* Category */}

            <div className="flex items-center gap-3">
                <span
                    aria-hidden="true"
                    className="h-px w-7 shrink-0 bg-brand-gold"
                />

                <p
                    className={cn(
                        "font-body text-xs font-semibold",
                        "uppercase tracking-widest",
                        "text-brand-orange-dark"
                    )}
                >
                    {project.category}
                </p>
            </div>

            {/* Project Title */}

            <h2
                className={cn(
                    "mt-3 font-heading font-medium",
                    "text-2xl leading-tight text-heading",
                    "sm:text-3xl xl:text-4xl"
                )}
            >
                {project.title}
            </h2>

            {/* Subtitle */}

            <p
                className={cn(
                    "mt-2 font-body text-xs font-semibold",
                    "uppercase leading-relaxed tracking-wider",
                    "text-brand-charcoal"
                )}
            >
                {project.subtitle}
            </p>

            {/* Description */}

            <p
                className={cn(
                    "mt-4 font-body text-sm",
                    "leading-relaxed text-description",
                    "sm:text-base"
                )}
            >
                {project.description}
            </p>

            {/* Project Information */}

            <div className="mt-6 sm:mt-7">
                <ProjectFacts project={project} />
            </div>

            {/* Explore Project Button */}

            <Link
                href={project.href}
                className={cn(
                    "group mt-7 inline-flex min-h-12 w-full",
                    "items-center justify-center gap-3 self-start",
                    "rounded-button bg-brand-gold px-6 py-3",
                    "font-body text-sm font-bold uppercase",
                    "tracking-wide text-brand-forest",
                    "transition-colors duration-300",
                    "hover:bg-brand-forest hover:text-brand-white",
                    "focus-visible:outline-2",
                    "focus-visible:outline-offset-4",
                    "focus-visible:outline-brand-forest",
                    "sm:w-auto"
                )}
            >
                Explore Project

                <ArrowRight
                    aria-hidden="true"
                    className={cn(
                        "size-4 transition-transform duration-300",
                        "group-hover:translate-x-1",
                        "motion-reduce:transition-none"
                    )}
                />
            </Link>
        </div>
    );
}

/* ==========================================
   FEATURED PROJECT SECTION
========================================== */

interface FeaturedProjectSectionProps {
    project?: FeaturedProjectData[];
    className?: string;
}

export default function FeaturedProjectSection({
    project = featuredProjectData,
    className,
}: FeaturedProjectSectionProps) {
    return (
        <section
            aria-label="Featured projects"
            className={cn(
                "bg-brand-ivory py-5",
                "lg:py-8 space-y-8",
                className
            )}
        >
            {
                project.map((Card, index) => {
                    const reverse = index % 2 !== 0
                    return (
                        <article
                            key={`${Card.title}-${index}`}
                            className={cn(
                                "content-area grid ",
                                "grid-cols-1 gap-2",
                                "rounded-glass border border-brand-gold/30",
                                "bg-brand-paper p-2 shadow-glass",
                                "sm:gap-3 sm:p-3",
                                "lg:grid-cols-12 lg:gap-4",

                            )}
                        >
                            <ProjectGallery
                                image={Card.image}
                                badge="Featured Project"
                                sizes="(min-width: 1440px) 820px, (min-width: 1024px) 58vw, 100vw"
                                className={cn(
                                    "lg:col-span-7 lg:self-stretch",
                                    reverse ? "lg:order-1" : "lg:order-2"
                                )}
                            />

                            <ProjectContent project={Card} reverse={reverse} />

                        </article>
                    )
                })
            }
        </section>
    );
}
