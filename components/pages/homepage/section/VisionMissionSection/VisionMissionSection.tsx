import { Eye, Target } from "lucide-react";
import Section from "@/components/ui/Section";
import Eyebrow from "@/components/ui/Heading/Eyebrow";
import CheckListItem from "@/components/ui/CheckListItem";
import IconBadge from "@/components/ui/IconBadge";
import { GrowLine, Reveal, Stagger } from "@/components/ui/Motion";
import { visionMission } from "./Data";

export default function VisionMissionSection() {
    const { vision, mission } = visionMission;

    return (
        <Section id="vision-mission" background="ivory">
            <Reveal direction="up">
                {/* One joined panel: vision on top (mobile) / left (desktop), mission below / right */}
                <div className="relative isolate overflow-hidden rounded-sm border border-brand-forest/10 bg-brand-white shadow-premium">

                    {/* Thin accent line across the full panel */}
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-1 bg-linear-to-r from-brand-orange via-brand-gold to-brand-orange" />

                    <div className="grid lg:grid-cols-[5fr_6fr]">

                        {/* Vision */}
                        <article className="brand-gradient relative flex flex-col justify-center gap-6 px-6 py-12 sm:px-10 md:px-12 md:py-16 lg:py-20">

                            {/* Soft gold light in one corner, the only decoration */}
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.08),transparent_60%)]"
                            />

                            <div className="flex items-center gap-4">
                                <IconBadge icon={Eye} tone="dark" shape="square" />
                                <Eyebrow tone="gold">{vision.eyebrow}</Eyebrow>
                            </div>

                            <GrowLine className="h-0.5 w-16 bg-brand-orange" delay={0.2} />

                            <p className="max-w-md font-heading text-2xl font-medium leading-snug text-brand-white md:text-3xl lg:text-[2rem]">
                                {vision.text}
                            </p>
                        </article>

                        {/* Mission */}
                        <article className="flex flex-col justify-center gap-6 bg-linear-to-br from-brand-white via-brand-white to-brand-sage/30 px-6 py-12 sm:px-10 md:px-12 md:py-16 lg:py-20">

                            <div className="flex items-center gap-4">
                                <IconBadge icon={Target} shape="square" />
                                <Eyebrow>{mission.eyebrow}</Eyebrow>
                            </div>

                            <GrowLine className="h-0.5 w-16 bg-brand-orange" delay={0.3} />

                            <Stagger
                                as="ul"
                                delay={0.3}
                                className="flex flex-col divide-y divide-brand-forest/10 *:py-4 [&>*:first-child]:pt-0 [&>*:last-child]:pb-0"
                            >
                                {mission.points.map((point) => (
                                    <CheckListItem key={point}>{point}</CheckListItem>
                                ))}
                            </Stagger>
                        </article>
                    </div>
                </div>
            </Reveal>
        </Section>
    );
}