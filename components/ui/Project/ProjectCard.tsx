
import Image from "next/image";
import Link from "next/link";

import { ArrowRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

import type {
    ProjectStatus,
} from "@/components/pages/Project/sections/AllProjects/Data";

/* ==========================================
   PROJECT CARD PROPS
========================================== */

interface ProjectCardProps {
    title: string;
    category: string;
    location: string;
    status: ProjectStatus;
    image: string;
    imageAlt: string;
    href: string;
    className?: string;
}

/* ==========================================
   PROJECT CATEGORY BADGE
========================================== */

function ProjectCategory({
    category,
}: {
    category: string;
}) {
    return (
        <span
            className={cn(
                "absolute top-3 left-3 z-10",
                "inline-flex items-center",
                "rounded-full bg-brand-forest",
                "px-3 py-1.5",
                "font-body text-xs font-semibold",
                "leading-none text-brand-white"
            )}
        >
            {category}
        </span>
    );
}

/* ==========================================
   PROJECT STATUS
========================================== */

function ProjectStatusBadge({
    status,
}: {
    status: ProjectStatus;
}) {
    return (
        <span
            className={cn(
                "inline-flex w-fit items-center",
                "rounded-md bg-brand-sage",
                "px-2.5 py-1",
                "font-body text-xs font-semibold",
                "leading-tight text-brand-forest"
            )}
        >
            {status}
        </span>
    );
}

/* ==========================================
   PROJECT CARD IMAGE
========================================== */

interface ProjectCardImageProps {
    image: string;
    imageAlt: string;
    category: string;
}

function ProjectCardImage({
    image,
    imageAlt,
    category,
}: ProjectCardImageProps) {
    return (
        <div
            className={cn(
                "relative isolate aspect-2/1",
                "w-full overflow-hidden",
                "rounded-lg bg-brand-sage"
            )}
        >
            <Image
                src={image}
                alt={imageAlt}
                fill
                loading="eager"
                draggable={false}
                sizes="(min-width: 1440px) 460px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className={cn(
                    "object-cover object-center",
                    "transition-transform duration-500",
                    "group-hover/project:scale-105",
                    "motion-reduce:transition-none",
                    "motion-reduce:transform-none"
                )}
            />

            <ProjectCategory category={category} />
        </div>
    );
}

/* ==========================================
   PROJECT LOCATION
========================================== */

function ProjectLocation({
    location,
}: {
    location: string;
}) {
    return (
        <span className="inline-flex min-w-0 items-center gap-1.5">
            <MapPin
                aria-hidden="true"
                strokeWidth={1.7}
                className="size-4 shrink-0 text-brand-forest"
            />

            <span
                className={cn(
                    "font-body text-xs font-medium",
                    "leading-relaxed text-description"
                )}
            >
                {location}
            </span>
        </span>
    );
}

/* ==========================================
   PROJECT ARROW
========================================== */

function ProjectArrow() {
    return (
        <span
            aria-hidden="true"
            className={cn(
                "inline-flex size-9 shrink-0",
                "items-center justify-center",
                "rounded-full border border-brand-gold",
                "text-brand-orange-dark",
                "transition-colors duration-300",
                "group-hover/project:bg-brand-orange",
                "group-hover/project:bg-brand-orange-dark",
                "group-hover/project:text-brand-white"
            )}
        >
            <ArrowRight
                strokeWidth={2.5}
                className="size-4"
            />
        </span>
    );
}

/* ==========================================
   PROJECT CARD CONTENT
========================================== */

interface ProjectCardContentProps {
    title: string;
    location: string;
    status: ProjectStatus;
}

function ProjectCardContent({
    title,
    location,
    status,
}: ProjectCardContentProps) {
    return (
        <div className="flex flex-1 flex-col px-3 pt-3 pb-3 sm:px-4">

            {/* Project Title */}

            <h3
                className={cn(
                    "font-heading font-medium",
                    "text-lg leading-snug text-heading",
                    "transition-colors duration-300",
                    "group-hover/project:text-brand-orange-dark",
                    "xl:text-xl"
                )}
            >
                {title}
            </h3>

            {/* Location, Status and Arrow */}

            <div
                className={cn(
                    "mt-auto flex items-center",
                    "justify-between gap-3 pt-3"
                )}
            >
                <div
                    className={cn(
                        "flex min-w-0 flex-wrap",
                        "items-center gap-x-3 gap-y-2"
                    )}
                >
                    <ProjectLocation location={location} />

                    <span
                        aria-hidden="true"
                        className={cn(
                            "hidden h-5 w-px shrink-0",
                            "bg-brand-gold/40 xl:block"
                        )}
                    />

                    <ProjectStatusBadge status={status} />
                </div>

                <ProjectArrow />
            </div>
        </div>
    );
}

/* ==========================================
   REUSABLE PROJECT CARD
========================================== */

export default function ProjectCard({
    title,
    category,
    location,
    status,
    image,
    imageAlt,
    href,
    className,
}: ProjectCardProps) {
    return (
        <Link
            href={href}
            className={cn(
                "group/project block h-full min-w-0",
                "rounded-xl",
                "focus-visible:outline-2",
                "focus-visible:outline-offset-4",
                "focus-visible:outline-brand-forest",
                className
            )}
        >
            <article
                className={cn(
                    "flex h-full flex-col",
                    "overflow-hidden rounded-xl",
                    "border border-brand-gold/25",
                    "bg-brand-paper p-1",
                    "transition-shadow duration-300",
                    "hover:border-brand-gold/60",
                    "hover:shadow-glass"
                )}
            >
                <ProjectCardImage
                    image={image}
                    imageAlt={imageAlt}
                    category={category}
                />

                <ProjectCardContent
                    title={title}
                    location={location}
                    status={status}
                />
            </article>
        </Link>
    );
}
