import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import ActionButton from "@/components/ui/Button/ActionButton";
import Eyebrow from "@/components/ui/Heading/Eyebrow";
import { GrowLine, Reveal } from "@/components/ui/Motion";
import { ctaContent } from "./Data";

const contactDetails = [
    {
        icon: Phone,
        label: "Call Us",
        value: "+91 98765 43210",
        href: "tel:+919876543210",
    },
    {
        icon: Mail,
        label: "Email Us",
        value: "info@westmountlanddevelopers.com",
        href: "mailto:info@westmountlanddevelopers.com",
    },
    {
        icon: MapPin,
        label: "Visit Us",
        value: "Bengaluru, Karnataka, India",
    },
] as const;

export default function CtaSection() {
    const { title, description, image, cta } = ctaContent;

    return (
        <section className="relative isolate overflow-hidden bg-brand-forest-dark">

            {/* Background image and overlay */}

            <Image
                src={image}
                alt=""
                fill
                sizes="100vw"
                className="-z-20 object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-brand-forest-dark/80" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-brand-forest-dark/60 via-transparent to-brand-forest-dark" />

            {/* Classic inset frame */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 hidden border border-brand-gold/30 sm:block md:inset-6"
            />

            {/* Centered message */}

            <Reveal className="relative mx-auto flex w-9/10 max-w-4xl flex-col items-center gap-6 py-20 text-center md:py-28">
                <Eyebrow tone="gold" centered>
                    Partner With Us
                </Eyebrow>

                <h2 className="font-heading text-3xl font-semibold leading-tight text-brand-white md:text-5xl lg:text-6xl">
                    {title}
                </h2>

                <GrowLine className="h-0.5 w-20 bg-brand-orange" delay={0.2} />

                <p className="max-w-2xl font-body text-sm leading-relaxed text-brand-ivory/85 md:text-base">
                    {description}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2 sm:gap-4">
                    <ActionButton href={cta.href}>{cta.label}</ActionButton>
                    <ActionButton href="tel:+919876543210" variant="outline">
                        Call Us
                    </ActionButton>
                </div>
            </Reveal>

            {/* Contact strip */}

            <Reveal delay={0.2} className="relative border-t border-brand-gold/30 bg-brand-forest-dark/80 backdrop-blur-sm">
                <ul className="mx-auto grid w-9/10 max-w-content-area divide-y divide-brand-gold/20 md:grid-cols-3 md:divide-x md:divide-y-0">
                    {contactDetails.map(({ icon: Icon, label, value, ...rest }) => {
                        const href = "href" in rest ? rest.href : undefined;

                        const content = (
                            <>
                                <Icon aria-hidden="true" className="size-6 shrink-0 text-brand-orange" />
                                <span className="min-w-0">
                                    <span className="block font-body text-xs uppercase tracking-widest text-brand-gold">
                                        {label}
                                    </span>
                                    <span className="block wrap-break-word font-body text-sm font-semibold text-brand-white md:text-base">
                                        {value}
                                    </span>
                                </span>
                            </>
                        );

                        return (
                            <li key={label}>
                                {href ? (
                                    <a
                                        href={href}
                                        className="flex items-center gap-4 px-0 py-5 transition-colors duration-300 hover:bg-brand-forest-light/40 md:justify-center md:px-6"
                                    >
                                        {content}
                                    </a>
                                ) : (
                                    <div className="flex items-center gap-4 px-0 py-5 md:justify-center md:px-6">
                                        {content}
                                    </div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </Reveal>
        </section>
    );
}