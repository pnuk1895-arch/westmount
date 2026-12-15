import { Scale, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

import {
    termsData,
    type TermItem as TermItemType,
    type TermsData,
} from "./Data";

/* ==========================================
   PREMIUM ICON TILE
   Forest tile with gold icon (items) or light
   gold tile with forest icon (header).
========================================== */

interface PremiumIconProps {
    icon: LucideIcon;
    tone?: "forest" | "gold";
    className?: string;
    iconClassName?: string;
}

function PremiumIcon({
    icon: Icon,
    tone = "forest",
    className,
    iconClassName,
}: PremiumIconProps) {
    return (
        <span
            className={cn(
                "relative isolate flex shrink-0 items-center justify-center overflow-hidden",
                "rounded-button ring-1 shadow-glass",
                "transition-transform duration-300 group-hover:-translate-y-0.5",
                tone === "forest"
                    ? "bg-linear-to-br from-brand-forest-light via-brand-forest to-brand-forest-dark text-brand-gold ring-brand-gold/60"
                    : "bg-linear-to-br from-brand-white via-brand-ivory to-brand-gold/30 text-brand-forest ring-brand-gold/50",
                className
            )}
        >
            {/* Soft glass highlight on the top half */}
            <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 -z-10 h-1/2 bg-linear-to-b from-brand-white/25 to-transparent"
            />

            <Icon
                aria-hidden="true"
                strokeWidth={1.5}
                className={cn("size-5 sm:size-7 lg:size-8", iconClassName)}
            />
        </span>
    );
}

/* ==========================================
   MOUNTAIN BACKGROUND
========================================== */

function MountainBackground() {
    return (
        <svg
            viewBox="0 0 1440 260"
            preserveAspectRatio="xMidYMax slice"
            aria-hidden="true"
            focusable="false"
            className={cn(
                "pointer-events-none absolute",
                "inset-x-0 bottom-0 w-full",
                "h-24 sm:h-36 lg:h-48 xl:h-56"
            )}
        >
            {/* Distant mountains */}
            <path
                d="M0 78
                L24 73 42 62 68 65 92 51
                118 58 140 67 168 63 192 80
                220 85 249 96 275 92 302 108
                336 114 365 125 394 113 420 119
                451 105 480 111 512 127 540 132
                570 142 601 132 632 140 660 125
                692 129 720 115 751 122 780 105
                810 113 842 96 875 103 902 91
                936 103 968 89 1002 96 1034 77
                1068 83 1100 64 1134 75 1165 58
                1200 67 1234 53 1265 62 1300 49
                1334 58 1370 45 1400 54 1440 42
                V260 H0 Z"
                className="fill-brand-sage/60"
            />

            {/* Middle-distance mountains */}
            <path
                d="M0 120
                L28 109 52 114 83 100 110 108
                142 121 171 117 200 135 230 142
                260 155 290 150 325 163 360 154
                392 166 424 151 455 158 489 173
                520 167 550 182 585 172 615 176
                650 161 684 170 716 154 748 164
                780 149 810 156 840 140 873 149
                904 131 938 142 970 120 1001 133
                1035 111 1067 119 1100 102 1134 110
                1168 96 1200 104 1232 87 1265 99
                1298 82 1330 95 1365 76 1400 85
                1440 70 V260 H0 Z"
                className="fill-brand-forest-light/10"
            />

            {/* Near mountains */}
            <path
                d="M0 168
                L30 156 60 163 89 147 118 154
                150 170 183 181 214 174 245 188
                276 196 310 188 342 202 375 196
                408 207 440 199 470 211 504 202
                535 217 568 209 600 220 633 207
                666 216 700 199 731 207 762 192
                794 201 826 183 858 190 891 170
                923 182 955 161 988 173 1020 150
                1054 164 1086 147 1118 156 1150 137
                1182 149 1215 126 1248 138 1280 119
                1314 131 1345 112 1378 125 1410 104
                1440 116 V260 H0 Z"
                className="fill-brand-forest-light/15"
            />

            {/* Foreground mountains */}
            <path
                d="M0 201
                L24 190 49 196 76 183 105 195
                132 191 159 209 189 217 218 210
                248 227 278 223 310 233 342 228
                375 239 408 230 440 241 475 233
                510 245 545 235 580 242 615 231
                650 238 686 224 720 232 755 216
                790 226 825 209 860 218 895 202
                930 211 965 194 1000 203 1035 184
                1070 194 1105 176 1140 188 1175 169
                1210 180 1245 160 1280 172 1315 151
                1350 165 1385 145 1415 154 1440 140
                V260 H0 Z"
                className="fill-brand-forest/20"
            />
        </svg>
    );
}

/* ==========================================
   DECORATIVE GOLDEN WAVES
========================================== */

function DecorativeWaves() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
        >
            {/* Left waves */}
            <svg
                viewBox="0 0 420 320"
                fill="none"
                className={cn(
                    "absolute -left-20 top-1/3",
                    "hidden w-80 md:block xl:w-96",
                    "text-brand-gold/35"
                )}
            >
                {Array.from({ length: 8 }, (_, index) => (
                    <path
                        key={index}
                        d={`M -20 ${290 + index * 9}
                            C 90 ${250 + index * 9},
                              110 ${90 + index * 9},
                              440 ${30 + index * 9}`}
                        stroke="currentColor"
                        strokeWidth="0.8"
                    />
                ))}
            </svg>

            {/* Right waves */}
            <svg
                viewBox="0 0 420 320"
                fill="none"
                className={cn(
                    "absolute -right-20 bottom-20",
                    "hidden w-80 md:block xl:w-96",
                    "rotate-180 text-brand-gold/35"
                )}
            >
                {Array.from({ length: 8 }, (_, index) => (
                    <path
                        key={index}
                        d={`M -20 ${290 + index * 9}
                            C 90 ${250 + index * 9},
                              110 ${90 + index * 9},
                              440 ${30 + index * 9}`}
                        stroke="currentColor"
                        strokeWidth="0.8"
                    />
                ))}
            </svg>
        </div>
    );
}

/* ==========================================
   TERMS SECTION HEADER
========================================== */

interface TermsSectionHeaderProps {
    title: string;
    subtitle: string;
    className?: string;
}

function TermsSectionHeader({
    title,
    subtitle,
    className,
}: TermsSectionHeaderProps) {
    return (
        <header
            className={cn(
                "flex items-center gap-4",
                "border-b border-brand-gold/50",
                "pb-6 sm:gap-5 sm:pb-7",
                "lg:gap-7 lg:pb-8",
                className
            )}
        >
            {/* Legal Icon */}
            <PremiumIcon
                icon={Scale}
                tone="gold"
                className="size-14 xs:size-16 sm:size-20 lg:size-24"
                iconClassName="size-8 xs:size-9 sm:size-11 lg:size-14"
            />

            {/* Vertical Divider */}
            <span
                aria-hidden="true"
                className={cn(
                    "w-px shrink-0 bg-brand-gold",
                    "h-12 sm:h-16 lg:h-20"
                )}
            />

            {/* Heading Content */}
            <div className="min-w-0 flex-1">
                <h2
                    className={cn(
                        "font-heading font-medium text-heading",
                        "text-xl leading-snug",
                        "sm:text-2xl lg:text-3xl",
                        "xl:text-4xl"
                    )}
                >
                    {title}
                </h2>

                <p
                    className={cn(
                        "mt-2 font-body italic text-description",
                        "text-xs leading-relaxed",
                        "sm:text-sm lg:text-lg"
                    )}
                >
                    {subtitle}
                </p>
            </div>
        </header>
    );
}

/* ==========================================
   TERM NUMBER BADGE
========================================== */

function TermNumber({
    index,
    className,
}: {
    index: number;
    className?: string;
}) {
    return (
        <span
            aria-hidden="true"
            className={cn(
                "inline-flex shrink-0 items-center justify-center",
                "h-8 w-9 rounded-button",
                "bg-linear-to-b from-brand-gold to-brand-gold/75 text-brand-forest",
                "ring-1 ring-brand-white/50 shadow-glass",
                "font-heading text-sm font-medium",
                "xs:w-10 xs:text-base",
                "sm:h-11 sm:w-14 sm:text-xl",
                "lg:h-12 lg:w-16 lg:text-2xl",
                className
            )}
        >
            {String(index + 1).padStart(2, "0")}
        </span>
    );
}

/* ==========================================
   INDIVIDUAL TERM ITEM
========================================== */

interface TermItemProps {
    item: TermItemType;
    index: number;
    className?: string;
}

function TermItem({
    item,
    index,
    className,
}: TermItemProps) {
    const Icon = item.icon;

    return (
        <li
            id={item.id}
            className={cn(
                "group flex items-start gap-3",
                "py-6 scroll-mt-24",
                "xs:gap-4",
                "sm:items-center sm:gap-6 sm:py-7",
                "lg:gap-8 lg:py-8",
                className
            )}
        >
            {/* Number, Divider and Icon */}
            <div
                className={cn(
                    "flex shrink-0 items-center",
                    "gap-2 xs:gap-3",
                    "sm:gap-5 lg:gap-7"
                )}
            >
                <TermNumber index={index} />

                <span
                    aria-hidden="true"
                    className={cn(
                        "w-px shrink-0 bg-brand-gold/70",
                        "h-8 sm:h-12 lg:h-16"
                    )}
                />

                <PremiumIcon
                    icon={Icon}
                    className="size-10 xs:size-11 sm:size-14 lg:size-16"
                />
            </div>

            {/* Text Content */}
            <div className="min-w-0 flex-1">
                <h3
                    className={cn(
                        "font-heading font-medium text-heading",
                        "text-base leading-snug",
                        "xs:text-lg sm:text-xl lg:text-2xl"
                    )}
                >
                    {item.title}
                </h3>

                <p
                    className={cn(
                        "mt-2 font-body font-normal",
                        "text-sm leading-relaxed text-description",
                        "sm:text-base lg:leading-relaxed"
                    )}
                >
                    {item.description}
                </p>
            </div>
        </li>
    );
}

/* ==========================================
   REUSABLE TERMS CARD
========================================== */

interface TermsCardProps {
    data: TermsData;
    className?: string;
}

function TermsCard({
    data,
    className,
}: TermsCardProps) {
    return (
        <article
            className={cn(
                "relative overflow-hidden",
                "rounded-glass",
                "border border-brand-gold/35",
                "bg-linear-to-b from-brand-white to-brand-paper",
                "shadow-premium",
                "p-5 xs:p-6 sm:p-8",
                "lg:p-10 xl:p-12",
                className
            )}
        >
            {/* Gold accent line across the top edge */}
            <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-brand-gold to-transparent"
            />

            <TermsSectionHeader
                title={data.title}
                subtitle={data.subtitle}
            />

            {/* Introduction */}
            <p
                className={cn(
                    "mt-6 font-body font-normal",
                    "text-sm leading-relaxed text-description",
                    "sm:mt-7 sm:text-base",
                    "lg:mt-8 lg:text-lg"
                )}
            >
                {data.description}
            </p>

            {/* Terms and Conditions */}
            <ol
                role="list"
                className={cn(
                    "mt-2 list-none",
                    "divide-y divide-brand-gold/30",
                    "sm:mt-4"
                )}
            >
                {data.items.map((item, index) => (
                    <TermItem
                        key={item.id}
                        item={item}
                        index={index}
                        className="last:pb-0"
                    />
                ))}
            </ol>
        </article>
    );
}

/* ==========================================
   MAIN TERMS SECTION
========================================== */

interface TermsSectionProps {
    data?: TermsData;
    className?: string;
}

export default function TermsSection({
    data = termsData,
    className,
}: TermsSectionProps) {
    return (
        <section
            aria-label={data.title}
            className={cn(
                "relative isolate overflow-hidden",
                "bg-linear-to-b from-brand-ivory to-brand-sage/30",
                "px-4 pt-8 pb-20",
                "sm:px-6 sm:pt-12 sm:pb-28",
                "lg:px-10 lg:pt-14 lg:pb-36",
                "xl:pt-16 xl:pb-40",
                className
            )}
        >
            {/* Decorative Background */}
            <DecorativeWaves />
            <MountainBackground />

            {/* Main Content Container */}
            <div className="relative z-10 mx-auto w-full max-w-content-area">
                <TermsCard
                    data={data}
                    className="mx-auto w-full max-w-5xl"
                />
            </div>
        </section>
    );
}