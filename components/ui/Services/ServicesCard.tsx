import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import SpotlightCard from "./SpotlightCard";

export interface ServiceCardProps {
    title: string;
    description: string;
    image: string;
    imageAlt?: string;
    href: string;
    index: number;
    ctaLabel?: string;
    footerLabel?: string;
    className?: string;
}

/** Image-led service card. Icon-free card with a client-side spotlight wrapper. */
export default function ServiceCard({
    title, description, image, imageAlt = "", href, index,
    ctaLabel = "Enquire About Service", footerLabel = "Westmount Service", className,
}: ServiceCardProps) {
    return (
        <article className={cn("h-full", className)}>
            <SpotlightCard className={cn(
                "group/card flex h-full flex-col gap-5 rounded-sm border border-brand-forest/10 bg-brand-ivory p-5 sm:p-6 xl:p-7",
                "transition-colors duration-300 hover:border-brand-gold focus-within:border-brand-gold",
                "motion-safe:transition-all motion-safe:hover:-translate-y-1 hover:shadow-glass focus-within:shadow-glass"
            )}>
                {/* Mobile: stacked. Tablet and desktop: image beside content. */}
                <div className="grid flex-1 items-center gap-5 sm:grid-cols-5 xl:gap-6">
                    <div className="relative aspect-4/3 w-full overflow-hidden rounded-sm bg-brand-sage sm:col-span-2">
                        <Image
                            src={image}
                            alt={imageAlt}
                            fill
                            sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 20vw, (min-width: 640px) 40vw, 100vw"
                            className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover/card:scale-105"
                        />
                    </div>
                    <div className="flex min-w-0 flex-col gap-2 sm:col-span-3">
                        <span className="font-body text-xs font-bold uppercase tracking-widest text-brand-orange-dark">
                            Service {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-heading text-xl font-semibold leading-snug text-heading xl:text-2xl">{title}</h3>
                        <p className="font-body text-sm leading-relaxed text-description md:text-base">{description}</p>
                    </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-brand-forest/10 pt-4">
                    <Link
                        href={href}
                        aria-label={`${ctaLabel}: ${title}`}
                        className="inline-flex min-h-11 items-center rounded-sm font-body text-xs font-bold uppercase tracking-widest text-heading transition-colors hover:text-brand-orange-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-forest"
                    >
                        {ctaLabel}
                    </Link>
                    <span className="font-body text-xs font-medium uppercase tracking-wide text-description">{footerLabel}</span>
                </div>
            </SpotlightCard>
        </article>
    );
}
