import type { LucideIcon } from "lucide-react";
import IconBadge from "@/components/ui/IconBadge";

interface StatItemProps {
    value: string;
    label: string;
    icon: LucideIcon;
}

export default function StatItem({ value, label, icon }: StatItemProps) {
    return (
        <div className="flex items-center gap-4 px-0 lg:px-6">
            <IconBadge icon={icon} />
            <div>
                <p className="font-heading text-3xl font-semibold text-brand-forest md:text-4xl">{value}</p>
                <p className="text-xs text-description md:text-sm">{label}</p>
            </div>
        </div>
    );
}
