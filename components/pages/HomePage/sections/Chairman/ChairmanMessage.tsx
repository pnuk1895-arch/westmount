import Image from "next/image";
import { Quote } from "lucide-react";
import Eyebrow from "@/components/ui/Heading/Eyebrow";
import Section from "@/components/ui/Section";
import { chairmanContent } from "@/components/pages/HomePage/sections/Chairman/Data";

export default function ChairmanSection() {
    const { eyebrow, title, quote, name, role, image, imageAlt } = chairmanContent;

    return (
        <Section background="paper" containerClassName="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl rounded-br-chairman shadow-premium">
                <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                />
            </div>

            <div className="flex flex-col gap-5">
                <Eyebrow>{eyebrow}</Eyebrow>
                <h2 className="font-heading text-3xl leading-tight md:text-4xl lg:text-5xl">{title}</h2>

                <figure className="flex flex-col gap-4">
                    <Quote aria-hidden="true" className="size-8 text-brand-gold" />
                    <blockquote className="body-description italic">{quote}</blockquote>
                    <figcaption className="border-l-2 border-brand-orange pl-4">
                        <p className="font-heading text-base text-brand-forest">{name}</p>
                        <p className="text-sm text-description">{role}</p>
                    </figcaption>
                </figure>
            </div>
        </Section>
    );
}
