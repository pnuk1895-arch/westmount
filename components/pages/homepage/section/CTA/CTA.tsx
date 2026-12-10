import Image from "next/image";
import ActionButton from "@/components/ui/ActionButton";
import { ctaContent } from "./Data";

export default function CtaSection() {
    const { title, description, image, cta } = ctaContent;

    return (
        <section className="relative isolate overflow-hidden bg-brand-forest-dark">
            <Image
                src={image}
                alt=""
                fill
                sizes="100vw"
                className="-z-20 object-cover"
            />
            <div aria-hidden="true" className="hero-overlay absolute inset-0 -z-10" />

            <div className="content-area flex flex-col items-start gap-6 py-14 md:py-20">
                <div className="flex max-w-xl flex-col gap-3">
                    <h2 className="font-heading text-3xl leading-tight text-brand-white md:text-4xl lg:text-5xl">
                        {title}
                    </h2>
                    <p className="body-description text-brand-ivory">{description}</p>
                </div>
                <ActionButton href={cta.href}>{cta.label}</ActionButton>
            </div>
        </section>
    );
}
