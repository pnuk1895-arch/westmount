import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface CheckListItemProps {
    children: ReactNode;
    className?: string;
}

export default function CheckListItem({ children, className }: CheckListItemProps) {
    return (
        <li className={cn("flex items-start gap-3", className)}>
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-orange text-brand-white">
                <Check aria-hidden="true" className="size-4" />
            </span>
            <span className="text-sm text-brand-charcoal md:text-base">{children}</span>
        </li>
    );
}
