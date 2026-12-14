import { Check, Eye, Target, type LucideIcon } from "lucide-react";

import Section from "@/components/ui/Section";
import {
    GrowLine,
    Reveal,
    Stagger,
    StaggerItem,
} from "@/components/ui/Motion";

import { visionMission } from "./Data";
import {MountainBackground, BottomWaves} from "@/public/svg/OurVision";

interface VisionMissionIconProps {
    icon: LucideIcon;
    tone: "forest" | "orange";
}

function VisionMissionIcon({
    icon: Icon,
    tone,
}: VisionMissionIconProps) {
    return (
        <div className="
            group relative flex size-24 shrink-0
            items-center justify-center rounded-full
            border border-brand-orange bg-brand-ivory
            p-1.5 shadow-glass
            sm:size-28 lg:size-36
            motion-safe:transition-transform
            motion-safe:duration-500
            motion-safe:hover:scale-105
        ">
            <div
                className={`
                    relative flex size-full items-center
                    justify-center overflow-hidden rounded-full
                    ${tone === "forest"
                        ? "brand-gradient"
                        : "bg-linear-to-br from-brand-orange-light to-brand-orange-dark"
                    }
                `}
            >
                {/* Inner decorative gold ring */}

                <span
                    aria-hidden="true"
                    className="
                        absolute inset-2 rounded-full
                        border border-brand-gold/70
                    "
                />

                <Icon
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="
                        relative size-10 text-brand-white
                        sm:size-12 lg:size-16
                        motion-safe:transition-transform
                        motion-safe:duration-300
                        motion-safe:group-hover:scale-110
                    "
                />
            </div>
        </div>
    );
}

export default function VisionMissionSection() {
    const { vision, mission } = visionMission;

    return (
        <div className="relative isolate overflow-hidden bg-brand-ivory">
            <Section
                id="vision-mission"
                background="ivory"
                spacious={false}
                containerClassName="relative isolate "
                
            >
                {/* Decorative mountain background */}

                <MountainBackground />

                <div className="relative grid min-w-0 gap-12 md:grid-cols-2 md:gap-10 lg:gap-20">

                    {/* Desktop and tablet separator */}

                    <span
                        aria-hidden="true"
                        className="
                            pointer-events-none absolute bottom-0
                            left-1/2 top-36 hidden w-px
                            bg-brand-gold/60 md:block
                        "
                    />

                    {/* Our Vision */}

                    <Reveal
                        direction="up"
                        className="flex min-w-0 flex-col items-center"
                    >
                        <article className="flex w-full flex-col items-center gap-6 text-center">

                            <VisionMissionIcon
                                icon={Eye}
                                tone="forest"
                            />

                            <h2 className="font-heading text-3xl font-normal uppercase text-brand-forest lg:text-4xl">
                                {vision.eyebrow}
                            </h2>

                            <GrowLine
                                className="h-1 w-20 rounded-full bg-brand-orange lg:w-28"
                                delay={0.2}
                            />

                            <p className="
                                mx-auto max-w-xl font-body
                                text-base leading-relaxed text-description
                                sm:text-lg lg:text-xl
                            ">
                                {vision.text}
                            </p>

                        </article>
                    </Reveal>

                    {/* Our Mission */}
                    <Reveal
                        direction="up"
                        delay={0.15}
                        className="
                            flex min-w-0 flex-col items-center
                            border-t border-brand-gold/40 pt-10
                            md:border-t-0 md:pt-0
                        "
                    >
                        <article className="flex w-full flex-col items-center gap-6">

                            <VisionMissionIcon
                                icon={Target}
                                tone="orange"
                            />

                            <h2 className="text-center font-heading text-3xl font-normal uppercase text-brand-forest lg:text-4xl">
                                {mission.eyebrow}
                            </h2>

                            <GrowLine
                                className="h-1 w-20 rounded-full bg-brand-orange lg:w-28"
                                delay={0.3}
                            />

                            {/* Mission checklist */}

                            <Stagger
                                as="ul"
                                delay={0.3}
                                stagger={0.08}
                                className="
                                    w-full max-w-xl divide-y
                                    divide-brand-gold/30
                                "
                            >
                                {mission.points.map((point) => (
                                    <li key={point}>
                                        <StaggerItem className="
                                            group flex min-w-0 items-start
                                            gap-3 rounded-sm px-2 py-4
                                            transition-colors duration-300
                                            hover:bg-brand-sage/30
                                            sm:gap-4
                                        ">
                                            <span className="
                                                flex size-9 shrink-0
                                                items-center justify-center
                                                rounded-lg bg-brand-sage
                                                text-brand-forest
                                                transition-colors duration-300
                                                group-hover:bg-brand-forest
                                                group-hover:text-brand-white
                                            ">
                                                <Check
                                                    size={20}
                                                    strokeWidth={2.5}
                                                    aria-hidden="true"
                                                />
                                            </span>

                                            <p className="
                                                min-w-0 font-body
                                                text-sm leading-relaxed
                                                text-description sm:text-base
                                                lg:text-lg
                                            ">
                                                {point}
                                            </p>
                                        </StaggerItem>
                                    </li>
                                ))}
                            </Stagger>

                        </article>
                    </Reveal>

                </div>
            </Section>

            {/* Decorative bottom waves */}

            <BottomWaves />
        </div>
    );
}