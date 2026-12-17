import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface IconFeatureProps {
    icon: LucideIcon;
    title: string;
    description: string;
    className?: string;
    iconClassName?: string;
}

export default function IconFeature({
    icon: Icon,
    title,
    description,
    className,
    iconClassName,
}: IconFeatureProps) {
    return (
        <div
            className={cn(
                "group flex min-w-0 items-start gap-3",
                "sm:gap-4",
                className
            )}
        >
            {/* Feature Icon */}

            <div
                className={cn(
                    "flex size-12 shrink-0",
                    "items-center justify-center",
                    "rounded-full bg-brand-sage",
                    "text-brand-forest",
                    "transition-colors duration-300",
                    "group-hover:bg-brand-forest",
                    "group-hover:text-brand-white",
                    "sm:size-14",
                    iconClassName
                )}
            >
                <Icon
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="size-6 sm:size-7"
                />
            </div>

            {/* Feature Content */}

            <div className="flex min-w-0 flex-col gap-1">
                <h3
                    className={cn(
                        "font-heading text-sm font-medium",
                        "leading-snug text-heading",
                        "sm:text-base"
                    )}
                >
                    {title}
                </h3>

                <p
                    className={cn(
                        "font-body text-sm",
                        "leading-relaxed text-description"
                    )}
                >
                    {description}
                </p>
            </div>
        </div>
    );
}