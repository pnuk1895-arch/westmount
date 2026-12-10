import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HoverLift from "@/components/ui/HoverLift";
import IconBadge from "@/components/ui/IconBadge";
import type { ProjectItem } from "../pages/homepage/section/OurOffering/Data";

type ProjectCardProps = Pick<ProjectItem, "title" | "description" | "href" | "image" | "icon">;

export default function ProjectCard({ title, description, href, image, icon }: ProjectCardProps) {
    return (
        <HoverLift>
            <Link
                href={href}
                className="group/card flex h-full flex-col overflow-hidden rounded-glass bg-brand-white shadow-glass transition-shadow duration-300 hover:shadow-premium"
            >
                <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover transition-transform duration-500 motion-safe:group-hover/card:scale-105"
                    />
                </div>

                <div className="flex flex-1 items-start gap-4 p-5">
                    <IconBadge icon={icon} />
                    <div className="flex-1">
                        <h3 className="font-heading text-lg">{title}</h3>
                        <p className="mt-1 text-sm text-description">{description}</p>
                    </div>
                    <ArrowRight
                        aria-hidden="true"
                        className="mt-1 size-5 shrink-0 text-brand-orange transition-transform duration-300 motion-safe:group-hover/card:translate-x-1"
                    />
                </div>
            </Link>
        </HoverLift>
    );
}
