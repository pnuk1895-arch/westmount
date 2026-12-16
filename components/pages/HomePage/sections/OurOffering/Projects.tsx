import ProjectCard from "@/components/ui/ProjectCard";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/Heading/SectionHeading";
import ActionButton from "@/components/ui/Button/ActionButton";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import { projects, projectsContent } from "@/components/pages/HomePage/sections/OurOffering/Data";

export default function ProjectsSection() {
    return (
        <Section id="projects" background="paper">
            <Reveal>
                <SectionHeading
                    align="center"
                    eyebrow={projectsContent.eyebrow}
                    title={projectsContent.title}
                    description={projectsContent.description}
                    changeEyebrow={false}
                    className="mb-12 max-w-3xl md:mb-16"
                />
            </Reveal>

            <Stagger stagger={0.1} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {projects.map((project, index) => (
                    <StaggerItem key={project.title} className="h-full">
                        <ProjectCard {...project} index={index} />
                    </StaggerItem>
                ))}
            </Stagger>

            <Reveal delay={0.2} className="mt-12 flex justify-center md:mt-16">
                <ActionButton href="/projects">View All Projects</ActionButton>
            </Reveal>
        </Section>
    );
}