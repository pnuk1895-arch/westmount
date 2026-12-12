import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/Heading/SectionHeading";
import HoverLift from "@/components/ui/HoverLift";
import IconBadge from "@/components/ui/IconBadge";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import { overviewCards, overviewContent } from "./Data";

export default function OverviewSection() {
    const { eyebrow, title, description } = overviewContent;

    return (
        <Section
            id="overview"
            background="ivory"
            className="bg-linear-to-b from-brand-paper to-brand-ivory"
            containerClassName="grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
        >
            {/* Intro */}

            <Reveal direction="left" className="lg:col-span-4 lg:border-r lg:border-brand-gold/40 lg:pr-10">
                <SectionHeading eyebrow={eyebrow} title={title} description={description} />
            </Reveal>

            {/* Overview cards */}

            <Stagger stagger={0.1} className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
                {overviewCards.map(({ title: cardTitle, description: cardDescription, icon }) => (
                    <StaggerItem key={cardTitle} className="h-full">
                        <HoverLift lift={6}>
                            <article className="group/card relative flex h-full items-start gap-5 overflow-hidden rounded-sm border border-brand-forest/10 bg-linear-to-br from-brand-white via-brand-ivory to-brand-sage/50 p-6 transition-colors duration-300 hover:border-brand-orange md:p-7">

                                {/* Top accent bar draws in on hover */}

                                <span
                                    aria-hidden="true"
                                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand-orange transition-transform duration-500 group-hover/card:scale-x-100 motion-reduce:transition-none"
                                />

                                <IconBadge icon={icon} shape="square" />

                                <div className="min-w-0">
                                    <h3 className="card-heading">{cardTitle}</h3>
                                    <p className="body-description mt-2">{cardDescription}</p>
                                </div>
                            </article>
                        </HoverLift>
                    </StaggerItem>
                ))}
            </Stagger>
        </Section>
    );
}