import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/Heading/SectionHeading";
import HoverLift from "@/components/ui/HoverLift";
import IconBadge from "@/components/ui/IconBadge";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import { cn } from "@/lib/utils";
import { whyChoosePoints, whyChooseContent } from "./Data";

export default function WhyChooseSection() {
    const lastIndex = whyChoosePoints.length - 1;

    return (
        <Section id="why-choose-us" background="alternate">
            <Reveal>
                <SectionHeading
                    align="center"
                    eyebrow={whyChooseContent.eyebrow}
                    title={whyChooseContent.title}
                    className="mb-12 max-w-3xl md:mb-16"
                    changeEyebrow={false}
                />
            </Reveal>

            {/* Route map: stops connected by a dashed path */}

            <div className="relative">

                {/* Mobile: vertical route line */}

                <span
                    aria-hidden="true"
                    className="absolute bottom-6 left-6 top-6 w-px -translate-x-1/2 border-l border-dashed border-brand-gold lg:hidden"
                />

                {/* Desktop: horizontal route line (first stop to last stop) */}

                <span
                    aria-hidden="true"
                    className="absolute left-1/10 right-1/10 top-6 hidden h-px border-t border-dashed border-brand-gold lg:block"
                />

                <Stagger as="ul" stagger={0.12} className="grid gap-10 lg:grid-cols-5 lg:gap-0">
                    {whyChoosePoints.map(({ title, description, icon }, index) => {
                        const isDestination = index === lastIndex;

                        return (
                            <StaggerItem key={title} as="li">
                                <HoverLift lift={6}>
                                    <div className="group/stop flex gap-5 lg:flex-col lg:items-center lg:gap-6 lg:px-4 lg:text-center">

                                        {/* Stop marker */}

                                        <IconBadge
                                            icon={icon}
                                            shape="square"
                                            className={cn(
                                                "relative z-10 shrink-0 ring-4 ring-section-alternate transition-colors duration-300",
                                                isDestination
                                                    ? "bg-brand-orange text-brand-white"
                                                    : "group-hover/stop:bg-brand-orange group-hover/stop:text-brand-white"
                                            )}
                                        />

                                        {/* Stop details */}

                                        <div className="flex flex-col gap-2">
                                            <span className="font-body text-sm font-bold tabular-nums tracking-widest text-brand-orange">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <h3 className="card-heading">{title}</h3>
                                            <p className="body-description">{description}</p>
                                        </div>
                                    </div>
                                </HoverLift>
                            </StaggerItem>
                        );
                    })}
                </Stagger>
            </div>
        </Section>
    );
}