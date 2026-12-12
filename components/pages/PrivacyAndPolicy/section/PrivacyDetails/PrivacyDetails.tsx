import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/Heading/SectionHeading";
import { Reveal, Stagger } from "@/components/ui/Motion";
import { detailsContent, policySections } from "./Data";

import type { ReactNode } from "react";
import { ChevronDown, type LucideIcon } from "lucide-react";
import IconBadge from "@/components/ui/IconBadge";
import { StaggerItem } from "@/components/ui/Motion";
import { cn } from "@/lib/utils";

interface AccordionItemProps {
    icon: LucideIcon;
    title: string;
    /** Short line shown under the title while closed. */
    description: string;
    /** Zero-based position, shown as "1.", "2." ... before the title. */
    index?: number;
    defaultOpen?: boolean;
    /** Content revealed when opened. */
    children: ReactNode;
    className?: string;
}

/**
 * Static accordion row built on the native <details> element (no JavaScript).
 * Use inside <Stagger as="ul"> so the rows animate in one after another.
 */
 function AccordionItem({
    icon,
    title,
    description,
    index,
    defaultOpen = false,
    children,
    className,
}: AccordionItemProps) {
    return (
        <StaggerItem as="li" className={className}>
            <details
                open={defaultOpen}
                className={cn(
                    "group/acc overflow-hidden rounded-sm border border-brand-forest/10",
                    "bg-linear-to-r from-brand-white to-brand-ivory",
                    "transition-colors duration-300 hover:border-brand-gold open:border-brand-orange"
                )}
            >
                <summary className="flex cursor-pointer items-center gap-4 p-4 md:gap-6 md:p-5">
                    <IconBadge icon={icon} shape="square" className="hidden sm:flex" />

                    <span aria-hidden="true" className="hidden h-10 w-px shrink-0 bg-brand-gold/50 sm:block" />

                    <span className="min-w-0 flex-1">
                        <span className="card-heading block">
                            {index !== undefined ? `${index + 1}. ` : ""}
                            {title}
                        </span>
                        <span className="body-description mt-1 block">{description}</span>
                    </span>

                    <ChevronDown
                        aria-hidden="true"
                        className="size-5 shrink-0 text-brand-forest transition-transform duration-300 group-open/acc:rotate-180 motion-reduce:transition-none"
                    />
                </summary>

                <div className="border-t border-brand-forest/10 px-4 py-5 sm:pl-24 md:px-5 md:py-6 md:pl-28">
                    {children}
                </div>
            </details>
        </StaggerItem>
    );
}

export default function PolicyDetailsSection() {
    return (
        <Section
            id="policy-details"
            background="paper"
            className="bg-linear-to-b from-brand-ivory to-brand-paper"
        >
            <Reveal>
                <SectionHeading
                    eyebrow={detailsContent.eyebrow}
                    title={detailsContent.title}
                    className="mb-10 md:mb-14"
                />
            </Reveal>

            <Stagger as="ul" stagger={0.08} className="flex flex-col gap-4">
                {policySections.map(({ title, description, icon, points }, index) => (
                    <AccordionItem
                        key={title}
                        index={index}
                        icon={icon}
                        title={title}
                        description={description}
                        defaultOpen={index === 0}
                    >
                        <ul className="flex flex-col gap-3">
                            {points.map((point) => (
                                <li key={point} className="body-description flex items-start gap-3">
                                    <span
                                        aria-hidden="true"
                                        className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-orange"
                                    />
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </AccordionItem>
                ))}
            </Stagger>
        </Section>
    );
}