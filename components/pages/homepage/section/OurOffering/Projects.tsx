import ProjectCard from "@/components/ui/ProjectCard";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ActionButton from "@/components/ui/ActionButton";
import { projects, projectsContent } from "./Data";

export default function ProjectsSection() {
    return (
        <Section id="projects" background="paper">
            <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <SectionHeading
                    eyebrow={projectsContent.eyebrow}
                    title={projectsContent.title}
                    description={projectsContent.description}
                    className="max-w-2xl"
                />
                <ActionButton href="/projects">View All Projects</ActionButton>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                    <ProjectCard key={project.title} {...project} />
                ))}
            </div>
        </Section>
    );
}
