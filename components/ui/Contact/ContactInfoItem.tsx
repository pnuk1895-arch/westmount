import type { LucideIcon } from "lucide-react";
import IconBadge from "@/components/ui/IconBadge";
import { cn } from "@/lib/utils";

interface ContactInfoItemProps {
    icon: LucideIcon;
    label: string;
    value: string;
    /** Makes the value a tel:, mailto: or web link. */
    href?: string;
    className?: string;
}

/** Icon tile with a small label and a value. Built for dark backgrounds. */
export default function ContactInfoItem({ icon, label, value, href, className }: ContactInfoItemProps) {
    const content = (
        <>
            <IconBadge icon={icon} tone="dark" shape="circle" />

            <span className="min-w-0 flex-1">
                <span className="block font-body text-xs font-semibold uppercase tracking-widest text-brand-gold">
                    {label}
                </span>
                <span
                    className={cn(
                        "mt-1 block wrap-break-word font-body text-sm font-light text-brand-white md:text-base",
                        href && "transition-colors duration-300 group-hover/info:text-brand-gold"
                    )}
                >
                    {value}
                </span>
            </span>
        </>
    );

    return (
        <li className={className}>
            {href ? (
                <a href={href} className="group/info flex items-start gap-4">
                    {content}
                </a>
            ) : (
                <div className="flex items-start gap-4">{content}</div>
            )}
        </li>
    );
}
