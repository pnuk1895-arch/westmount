import { Mountain } from "lucide-react";
import ActionButton from "@/components/ui/Button/ActionButton";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/Heading/SectionHeading";
import ValueCard from "@/components/ui/ValueCard";
import { GrowLine, Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import { coreValues, coreValuesContent } from "./Data";

export default function CoreValuesSection() {
    return (
        <Section id="core-values" background="ivory" containerClassName="grid gap-8 lg:grid-cols-12 lg:gap-10">

            {/* Left: sticky intro panel */}

            <Reveal direction="left" className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
                <div className="brand-gradient relative isolate overflow-hidden rounded-sm border border-brand-gold/30 p-8 shadow-premium md:p-10">

                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand-orange" />

                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-20 -top-20 -z-10 size-72 rounded-full bg-brand-orange/15 blur-3xl"
                    />
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-24 -left-16 -z-10 size-72 rounded-full bg-brand-gold/10 blur-3xl"
                    />
                    <Mountain
                        aria-hidden="true"
                        strokeWidth={1}
                        className="pointer-events-none absolute -bottom-8 -right-8 -z-10 size-56 text-brand-gold/10"
                    />

                    <SectionHeading
                        tone="dark"
                        eyebrow={coreValuesContent.eyebrow}
                        title={coreValuesContent.title}
                        description={coreValuesContent.description}
                    />

                    <GrowLine className="mt-8 h-0.5 w-20 rounded-full bg-brand-orange" delay={0.2} />

                    <ActionButton href="#contact" className="mt-8">
                        Get in Touch
                    </ActionButton>
                </div>
            </Reveal>

            {/* Right: values grid */}

            <Stagger stagger={0.08} className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
                {coreValues.map((value, index) => (
                    <StaggerItem key={value.title} className="h-full">
                        <ValueCard {...value} index={index} />
                    </StaggerItem>
                ))}
            </Stagger>
        </Section>
    );
}