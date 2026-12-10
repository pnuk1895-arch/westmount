import { ArrowRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import IconBadge from "@/components/ui/IconBadge";

interface ProcessStepProps {
    title: string;
    description: string;
    icon: LucideIcon;
    showArrow?: boolean;
    className?: string;
}

export default function ProcessStep({
    title,
    description,
    icon,
    showArrow = false,
    className,
}: ProcessStepProps) {
    return (
        <div className={cn("flex items-start gap-4", className)}>
            <div className="flex flex-col gap-3">
                <IconBadge icon={icon} tone="dark" />
                <h3 className="font-heading text-lg text-brand-white">{title}</h3>
                <p className="text-sm text-brand-ivory/80">{description}</p>
            </div>
            {showArrow ? (
                <ArrowRight aria-hidden="true" className="mt-3 hidden size-5 shrink-0 text-brand-gold lg:block" />
            ) : null}
        </div>
    );
}
