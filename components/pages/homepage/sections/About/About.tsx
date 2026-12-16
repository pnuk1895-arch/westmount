import Image from "next/image";
import ActionButton from "@/components/ui/Button/ActionButton";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/Heading/SectionHeading";
import { GrowLine, Reveal } from "@/components/ui/Motion";
import { aboutContent } from "@/components/pages/HomePage/sections/About/Data";

export default function AboutSection() {
    const { eyebrow, title, description, image, imageAlt, cta } = aboutContent;

    return (
        <Section id="about"
            background="ivory"
            containerClassName="
        grid min-w-0 grid-cols-1 items-center
        gap-10 overflow-x-clip
        lg:grid-cols-2 lg:gap-16
    ">
            <Reveal direction="left" className="flex flex-col items-start gap-6">
                <SectionHeading eyebrow={eyebrow} title={title} description={description} />
                <GrowLine className="h-0.5 w-20 rounded-full bg-brand-orange" delay={0.2} />
                <ActionButton href={cta.href}>{cta.label}</ActionButton>
            </Reveal>

            <Reveal direction="right" delay={0.1} className="relative ">

                {/* Offset outline frame */}


                <div className="relative aspect-video w-full overflow-hidden rounded-sm border border-brand-gold/30 shadow-premium">
                    <Image
                        src={image}
                        alt={imageAlt}
                        loading="eager"
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover"
                    />

                    {/* Orange top edge */}

                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand-orange" />
                </div>
            </Reveal>
        </Section>
    );
}