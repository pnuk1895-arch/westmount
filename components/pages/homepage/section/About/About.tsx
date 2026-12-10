import Image from "next/image";
import ActionButton from "@/components/ui/ActionButton";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { aboutContent } from "./data";

export default function AboutSection() {
    const { eyebrow, title, description, image, imageAlt, cta } = aboutContent;

    return (
        <Section id="about" background="ivory" containerClassName="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col items-start gap-6">
                <SectionHeading eyebrow={eyebrow} title={title} description={description} />
                <ActionButton href={cta.href}>{cta.label}</ActionButton>
            </div>

            <div className="relative aspect-video w-full overflow-hidden rounded-glass shadow-premium">
                <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                />
            </div>
        </Section>
    );
}
