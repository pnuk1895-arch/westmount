"use client"


import { cn } from "@/lib/utils";

import ProjectCard from "@/components/ui/Project/ProjectCard";

import {
    allProjectsData,
    type AllProjectsData,
    type ProjectItem,
} from "./Data";

/* ==========================================
   PROJECT SECTION HEADING
========================================== */

interface ProjectsSectionHeaderProps {
    eyebrow: string;
    title: string;
    className?: string;
}

function ProjectsSectionHeader({
    eyebrow,
    title,
    className,
}: ProjectsSectionHeaderProps) {
    return (
        <header className={cn("mb-7 sm:mb-9 lg:mb-10", className)}>

            {/* Eyebrow */}

            <div className="flex items-center gap-3">
                <span
                    aria-hidden="true"
                    className="h-px w-7 shrink-0 bg-brand-gold sm:w-10"
                />

                <p
                    className={cn(
                        "font-body text-xs font-semibold",
                        "uppercase tracking-widest",
                        "text-brand-orange-dark",
                        "sm:text-sm"
                    )}
                >
                    {eyebrow}
                </p>

                <span
                    aria-hidden="true"
                    className="h-px w-7 shrink-0 bg-brand-gold sm:w-10"
                />
            </div>

            {/* Section Title */}

            <h2
                className={cn(
                    "mt-3 font-heading font-medium",
                    "text-3xl leading-tight text-heading",
                    "sm:text-4xl lg:text-5xl"
                )}
            >
                {title}
            </h2>
        </header>
    );
}

/* ==========================================
   RESPONSIVE PROJECT GRID
========================================== */

interface ProjectsGridProps {
    projects: readonly ProjectItem[];
    className?: string;
}

function ProjectsGrid({
    projects,
    className,
}: ProjectsGridProps) {
    return (
        <div
            className={cn(
                "grid grid-cols-1 gap-5",
                "sm:grid-cols-2 sm:gap-6",
                "lg:grid-cols-3",
                "xl:gap-7",
                className
            )}
        >
            {projects.map((project) => (
                <ProjectCard
                    key={project.id}
                    title={project.title}
                    category={project.category}
                    location={project.location}
                    status={project.status}
                    image={project.image}
                    imageAlt={project.imageAlt}
                    href={project.href}
                />
            ))}
        </div>
    );
}

/* ==========================================
   ALL PROJECTS SECTION
========================================== */

interface AllProjectsSectionProps {
    data?: AllProjectsData;
    className?: string;
}

export default function AllProjectsSection({
    data = allProjectsData,
    className,
}: AllProjectsSectionProps) {
    return (
        <section
            aria-label={data.title}
            className={cn(
                "relative overflow-hidden bg-brand-ivory",
                "py-10",
                " sm:py-12",
                " lg:py-16",
                className
            )}
        >
            <div className="content-area">

                <ProjectsSectionHeader
                    eyebrow={data.eyebrow}
                    title={data.title}
                />

                <ProjectsGrid
                    projects={data.projects}
                />

            </div>
        </section>
    );
}
