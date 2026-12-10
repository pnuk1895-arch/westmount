import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import StatItem from "@/components/ui/StatItem";
import { stats, statsContent } from "./Data";

export default function StatsSection() {
    return (
        <Section background="alternate" spacious={false} containerClassName="grid items-center gap-8 lg:grid-cols-3">
            <SectionHeading eyebrow={statsContent.eyebrow} title={statsContent.title} />

            <div className="grid grid-cols-1 gap-6 xs:grid-cols-2 lg:col-span-2 lg:grid-cols-4 lg:gap-0">
                {stats.map((stat, index) => (
                    <div key={stat.label} className={index > 0 ? "lg:border-l lg:border-brand-gold/40" : undefined}>
                        <StatItem {...stat} />
                    </div>
                ))}
            </div>
        </Section>
    );
}
