import Image from "next/image";

import { cn } from "@/lib/utils";

import {
    whyJoinWestmountData,
    type WhyJoinWestmountData,
} from "./Data";
import IconFeature from "@/components/ui/Career/IconFeatures";
import SectionHeading from "@/components/ui/Heading/SectionHeading";

interface WhyJoinWestmountProps {
    data?: WhyJoinWestmountData;
    className?: string;
}

const HeadingDetails= {
    eyebrow:"WHY JOIN WESTMOUNT",
    title:"a place to grow, build and make an impact",
    description:"At Westmount, we combine vision, expertise and a people-first culture to deliver high-quality, usutainanle development.",
    
}

export default function WhyJoinWestmount({
    data = whyJoinWestmountData,
    className,
}: WhyJoinWestmountProps) {
    const {
        eyebrow,
        title,
        description,
        image,
        benefits,
    } = data;

    return (
        <section
            id="why-join-westmount"
            aria-labelledby="why-join-westmount-heading"
            className={cn(
                "bg-brand-ivory",
                "py-10 sm:py-14 lg:py-20",
                className
            )}
        >
            <div
                className={cn(
                    "content-area grid grid-cols-1",
                    "items-center gap-8",
                    "md:gap-10",
                    "lg:grid-cols-12 lg:gap-12",
                    "xl:gap-16"
                )}
            >
                {/* =================================
                    SECTION IMAGE
                ================================= */}

                <div
                    className={cn(
                        "group relative isolate",
                        "aspect-4/3 min-w-0",
                        "overflow-hidden rounded-glass",
                        "bg-brand-sage",
                        "sm:aspect-video",
                        "lg:col-span-5 lg:aspect-auto",
                        "lg:min-h-96 lg:self-stretch"
                    )}
                >
                    <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 1440px) 560px, (min-width: 1024px) 42vw, 100vw"
                        draggable={false}
                        className={cn(
                            "object-cover object-center",
                            "motion-safe:transition-transform",
                            "motion-safe:duration-700",
                            "motion-safe:group-hover:scale-105"
                        )}
                    />
                </div>

                {/* =================================
                    SECTION CONTENT
                ================================= */}

                <div
                    className={cn(
                        "flex min-w-0 flex-col",
                        "gap-6 sm:gap-8",
                        "lg:col-span-7"
                    )}
                >
                    {/* Section Heading */}

                    <SectionHeading {...HeadingDetails} />

                    {/* Career Benefits */}

                    <div
                        className={cn(
                            "grid grid-cols-1 gap-5",
                            "sm:grid-cols-2 sm:gap-6",
                            "lg:gap-x-6 lg:gap-y-8"
                        )}
                    >
                        {benefits.map((benefit) => (
                            <IconFeature
                                key={benefit.title}
                                {...benefit}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}