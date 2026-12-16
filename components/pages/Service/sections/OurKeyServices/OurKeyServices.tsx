import Section from "@/components/ui/Section";
import { Reveal, GrowLine, Stagger, StaggerItem } from "@/components/ui/Motion";
import { cn } from "@/lib/utils";
import { ourKeyServicesData, type KeyServicesData } from "./Data";
import ServiceCard from "@/components/ui/Services/ServicesCard";

interface OurKeyServicesProps {
    data?: KeyServicesData;
    className?: string;
}

/** Data-driven services section using the existing scroll animation primitives. */
export default function OurKeyServices({ data = ourKeyServicesData, className }: OurKeyServicesProps) {
    return (
        <Section id={data.id} background="paper" spacious={false} className={cn(className)}>
            <div className="flex flex-col gap-8 md:gap-12">
                {/* Split heading follows the desktop reference. */}
                <Reveal>
                    <div className="grid items-end gap-4 lg:grid-cols-2 lg:gap-12">
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center gap-3">
                                <GrowLine className="h-0.5 w-10 shrink-0 rounded-full bg-brand-orange" />
                                <span className="font-body text-xs font-bold uppercase tracking-widest text-brand-orange-dark">{data.eyebrow}</span>
                            </div>
                            <h2 id={`${data.id}-heading`} className="font-heading text-3xl font-semibold leading-tight text-heading sm:text-4xl lg:text-5xl">{data.title}</h2>
                        </div>
                        <p className="max-w-xl font-body text-base leading-relaxed text-description md:text-lg">{data.description}</p>
                    </div>
                </Reveal>

                <Stagger as="ul" stagger={0.12} className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
                    {data.services.map((service, index) => (
                        <StaggerItem as="li" key={service.title} className="min-w-0">
                            <ServiceCard {...service} index={index} />
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>
        </Section>
    );
}
