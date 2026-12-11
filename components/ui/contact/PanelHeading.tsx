import { cn } from "@/lib/utils";
import { GrowLine } from "@/components/ui/Motion";

interface PanelHeadingProps {
    title: string;
    description?: string;
    /** "dark" for forest backgrounds, "light" for ivory or white backgrounds. */
    tone?: "light" | "dark";
    className?: string;
}

/** Small panel title with an orange accent line above it. */
export default function PanelHeading({ title, description, tone = "light", className }: PanelHeadingProps) {
    const isDark = tone === "dark";

    return (
        <div className={cn("flex flex-col gap-4", className)}>
            <GrowLine className="h-0.5 w-10 bg-brand-orange" />

            <h2
                className={cn(
                    "font-heading text-xl font-semibold uppercase tracking-widest md:text-2xl",
                    isDark && "text-brand-ivory"
                )}
            >
                {title}
            </h2>

            {description ? (
                <p className={cn("body-description", isDark && "text-brand-ivory/80")}>{description}</p>
            ) : null}
        </div>
    );
}
