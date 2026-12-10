import Section from "@/components/ui/Section";
import Eyebrow from "@/components/ui/Eyebrow";
import CheckListItem from "@/components/ui/CheckListItem";
import { visionMission } from "./Data";

export default function VisionMissionSection() {
    const { vision, mission } = visionMission;

    return (
        <Section id="vision-mission" background="ivory" containerClassName="grid gap-6 lg:grid-cols-2">
            <div className="brand-gradient flex flex-col gap-5 rounded-glass p-8 shadow-premium md:p-10">
                <Eyebrow tone="gold">{vision.eyebrow}</Eyebrow>
                <p className="font-heading text-2xl leading-snug text-brand-white md:text-3xl">{vision.text}</p>
            </div>

            <div className="flex flex-col gap-5 rounded-glass bg-brand-white p-8 shadow-glass md:p-10">
                <Eyebrow>{mission.eyebrow}</Eyebrow>
                <ul className="flex flex-col gap-4">
                    {mission.points.map((point) => (
                        <CheckListItem key={point}>{point}</CheckListItem>
                    ))}
                </ul>
            </div>
        </Section>
    );
}
