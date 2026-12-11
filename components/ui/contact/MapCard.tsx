import { ArrowUpRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface MapCardProps {
    /** Link opened by the directions button. */
    href: string;
    label?: string;
    className?: string;
}

/** Static illustrated map with a pin and a directions button. */
export default function MapCard({ href, label = "Get Directions", className }: MapCardProps) {
    return (
        <div
            className={cn(
                "relative aspect-video w-full overflow-hidden rounded-sm border border-brand-gold/30 bg-section-alternate",
                className
            )}
        >
            <svg
                viewBox="0 0 480 270"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
                className="absolute inset-0 size-full"
            >
                {/* Park areas */}

                <rect x="300" y="24" width="130" height="84" rx="4" className="fill-brand-sage" />
                <rect x="20" y="204" width="100" height="44" rx="4" className="fill-brand-sage" />

                {/* Plot blocks */}

                <g className="fill-brand-ivory stroke-brand-sage">
                    <rect x="20" y="20" width="70" height="48" />
                    <rect x="100" y="20" width="70" height="48" />
                    <rect x="180" y="20" width="70" height="48" />
                    <rect x="20" y="78" width="70" height="48" />
                    <rect x="100" y="78" width="70" height="48" />
                    <rect x="180" y="78" width="70" height="48" />
                    <rect x="300" y="154" width="70" height="44" />
                    <rect x="380" y="154" width="70" height="44" />
                    <rect x="300" y="208" width="70" height="44" />
                    <rect x="380" y="208" width="70" height="44" />
                    <rect x="150" y="208" width="100" height="44" />
                </g>

                {/* Roads */}

                <g className="fill-none stroke-brand-white" strokeWidth={12} strokeLinecap="round">
                    <path d="M0 140 H480" />
                    <path d="M276 0 V270" />
                </g>
            </svg>

            {/* Pin */}

            <MapPin
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 size-12 -translate-x-1/2 -translate-y-full fill-brand-orange stroke-brand-white"
            />

            {/* Directions button */}

            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-sm bg-brand-forest px-4 py-2.5 font-body text-xs font-bold text-brand-white transition-colors duration-300 hover:bg-brand-forest-light md:text-sm"
            >
                {label}
                <ArrowUpRight aria-hidden="true" className="size-4 text-brand-orange" />
            </a>
        </div>
    );
}
