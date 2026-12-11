import { Eye, Target } from "lucide-react";
import Section from "@/components/ui/Section";
import Eyebrow from "@/components/ui/Heading/Eyebrow";
import CheckListItem from "@/components/ui/CheckListItem";
import HoverLift from "@/components/ui/HoverLift";
import IconBadge from "@/components/ui/IconBadge";
import { GrowLine, Reveal, Stagger } from "@/components/ui/Motion";
import { visionMission } from "./Data";

export default function VisionMissionSection() {
    const { vision, mission } = visionMission;

    return (
        <Section id="vision-mission" background="ivory" containerClassName="grid gap-6 lg:grid-cols-2 lg:gap-8 overflow-hidden">

            {/* Vision */}

            <Reveal direction="left" className="h-full">
                <HoverLift lift={6}>
                    <article className="brand-gradient relative isolate flex h-full flex-col gap-6 overflow-hidden rounded-sm border border-brand-gold/30 p-8 shadow-premium md:p-12">

                        {/* Orange top edge */}

                        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand-orange" />

                        {/* Decorative glows and watermark icon */}

                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-20 -top-20 -z-10 size-72 rounded-full bg-brand-orange/15 blur-3xl"
                        />
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-24 -left-16 -z-10 size-72 rounded-full bg-brand-gold/10 blur-3xl"
                        />
                        <Eye
                            aria-hidden="true"
                            strokeWidth={1}
                            className="pointer-events-none absolute -bottom-6 -right-6 -z-10 size-48 text-brand-gold/10"
                        />

                        <div className="flex items-center gap-4">
                            <IconBadge icon={Eye} tone="dark" shape="square" />
                            <Eyebrow tone="gold">{vision.eyebrow}</Eyebrow>
                        </div>

                        <GrowLine className="h-0.5 w-20 bg-brand-orange" delay={0.2} />

                        <p className="font-heading text-2xl font-medium leading-snug text-brand-white md:text-3xl">
                            {vision.text}
                        </p>
                    </article>
                </HoverLift>
            </Reveal>

            {/* Mission */}

            <Reveal direction="right" delay={0.1} className="h-full ">
                <HoverLift lift={6}>
                    <article className="relative isolate flex h-full flex-col gap-6 overflow-hidden rounded-sm border border-brand-forest/10 bg-brand-white p-8 md:p-12">

                        {/* Orange top edge */}

                        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand-orange" />

                        <Target
                            aria-hidden="true"
                            strokeWidth={1}
                            className="pointer-events-none absolute -right-6 -top-6 -z-10 size-40 text-brand-sage"
                        />

                        <div className="flex items-center gap-4">
                            <IconBadge icon={Target} shape="square" />
                            <Eyebrow>{mission.eyebrow}</Eyebrow>
                        </div>

                        <GrowLine className="h-0.5 w-20 bg-brand-orange" delay={0.3} />

                        <Stagger as="ul" delay={0.3} className="flex flex-col gap-4">
                            {mission.points.map((point) => (
                                <CheckListItem key={point}>{point}</CheckListItem>
                            ))}
                        </Stagger>
                    </article>
                </HoverLift>
            </Reveal>
        </Section>
    );
}