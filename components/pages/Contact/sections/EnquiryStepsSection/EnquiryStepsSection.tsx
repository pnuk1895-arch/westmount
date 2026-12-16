import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/Heading/SectionHeading";
import ValueCard from "@/components/ui/ValueCard";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import { stepsContent , steps } from "@/components/pages/Contact/sections/EnquiryStepsSection/Data";


export default function EnquiryStepsSection() {
    return (
        <Section id="how-it-works" background="paper">
            <Reveal>
                <SectionHeading
                    align="center"
                    eyebrow={stepsContent.eyebrow}
                    title={stepsContent.title}
                    description={stepsContent.description}
                    changeEyebrow={false}
                    className="mb-12 max-w-3xl md:mb-16"
                />
            </Reveal>

            <Stagger stagger={0.1} className="grid gap-6 md:grid-cols-3 lg:gap-8">
                {steps.map((step, index) => (
                    <StaggerItem key={step.title} className="h-full">
                        <ValueCard {...step} index={index} />
                    </StaggerItem>
                ))}
            </Stagger>
        </Section>
    );
}
