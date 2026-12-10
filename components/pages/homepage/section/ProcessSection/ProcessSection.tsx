import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ProcessStep from "@/components/ui/ProcessStep";
import { processContent, processSteps } from "./Data";

export default function ProcessSection() {
    return (
        <Section background="forest" containerClassName="grid items-start gap-10 lg:grid-cols-3">
            <SectionHeading eyebrow={processContent.eyebrow} title={processContent.title} tone="dark" />

            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-4">
                {processSteps.map((step, index) => (
                    <ProcessStep key={step.title} {...step} showArrow={index < processSteps.length - 1} />
                ))}
            </div>
        </Section>
    );
}
