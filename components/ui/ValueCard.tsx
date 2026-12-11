import type { LucideIcon } from "lucide-react";
import HoverLift from "@/components/ui/HoverLift";
import IconBadge from "@/components/ui/IconBadge";

interface ValueCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    /** Zero-based position, shown as 01, 02, 03... */
    index?: number;
}

export default function ValueCard({ title, description, icon, index = 0 }: ValueCardProps) {
    return (
        <HoverLift lift={6}>
            <article className="group/value relative flex h-full flex-col gap-5 overflow-hidden rounded-sm border border-brand-forest/10 bg-brand-white p-6 transition-all duration-300 hover:border-brand-orange hover:shadow-glass md:p-7">

                {/* Top accent bar draws in on hover */}

                <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand-orange transition-transform duration-500 group-hover/value:scale-x-100 motion-reduce:transition-none"
                />

                <div className="flex items-start justify-between">
                    <IconBadge icon={icon} shape="square" />
                    <span
                        aria-hidden="true"
                        className="font-body text-sm font-bold tabular-nums tracking-widest text-brand-gold transition-colors duration-300 group-hover/value:text-brand-orange"
                    >
                        {String(index + 1).padStart(2, "0")}
                    </span>
                </div>

                <h3 className="card-heading uppercase tracking-wide">{title}</h3>

                <p className="body-description border-t border-brand-forest/10 pt-4">{description}</p>
            </article>
        </HoverLift>
    );
}