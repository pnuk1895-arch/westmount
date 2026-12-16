import Section from "@/components/ui/Section";
import { Reveal, GrowLine, Stagger, StaggerItem } from "@/components/ui/Motion";
import { cn } from "@/lib/utils";
import { workProcessData, type WorkProcessContent } from "./Data";

interface WorkProcessProps {
    data?: WorkProcessContent;
    className?: string;
}

export interface ProcessCardProps {
    title: string;
    description: string;
    index: number;
    className?: string;
}

/** Icon-free process step; the number replaces the reference icon. */
function ProcessCard({ title, description, index, className }: ProcessCardProps) {
    return (
        <article className={cn(
            "group/step flex h-full min-w-0 flex-col items-center gap-3 text-center",
            "rounded-button p-3 sm:p-4",
            "transition-colors duration-300 hover:bg-brand-ivory",
            "motion-safe:transition-all motion-safe:hover:-translate-y-1",
            className
        )}>
            <span aria-hidden="true" className={cn(
                "flex size-16 shrink-0 items-center justify-center rounded-full",
                "border border-brand-gold/30 bg-brand-ivory",
                "font-heading text-2xl font-semibold tabular-nums text-brand-orange-dark",
                "transition-colors duration-300",
                "group-hover/step:border-brand-gold group-hover/step:bg-brand-forest",
                "group-hover/step:text-brand-ivory"
            )}>
                {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="font-heading text-base font-semibold leading-snug text-heading md:text-lg">
                {title}
            </h3>
            <p className="font-body text-sm leading-relaxed text-description">
                {description}
            </p>
        </article>
    );
}


/** Responsive process section with an ordered, scroll-animated sequence. */
export default function WorkProcess({ data = workProcessData, className }: WorkProcessProps) {
    return (
        <Section id={data.id} background="paper" spacious={false}
            className={cn("py-12 md:py-16", className)}>
            <div className="grid items-start gap-8 xl:grid-cols-3 xl:gap-10">
                <Reveal className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                        <GrowLine className="h-0.5 w-8 shrink-0 rounded-full bg-brand-orange" />
                        <span className="font-body text-xs font-bold uppercase tracking-widest text-brand-orange-dark">
                            {data.eyebrow}
                        </span>
                    </div>
                    <h2 id={`${data.id}-heading`} className="font-heading text-3xl font-semibold leading-tight text-heading sm:text-4xl">
                        {data.title}
                    </h2>
                </Reveal>

                {/* Motion does not support an ol tag; keep native ordered-list semantics. */}
                <Stagger stagger={0.12} className="min-w-0 xl:col-span-2">
                    <ol className="grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-4 lg:gap-3">
                        {data.steps.map((step, index) => (
                            <StaggerItem as="li" key={step.title} className="min-w-0">
                                <ProcessCard {...step} index={index} />
                            </StaggerItem>
                        ))}
                    </ol>
                </Stagger>
            </div>
        </Section>
    );
}
