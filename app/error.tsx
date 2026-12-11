"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";
import ActionButton from "@/components/ui/Button/ActionButton";
import StatusPage from "@/components/ui/StatusPage";

interface ErrorPageProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function Error({ error, reset }: ErrorPageProps) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <StatusPage
            code="500"
            eyebrow="Something went wrong"
            title="We hit an unexpected problem."
            description="Something went wrong on our side. Please try again, and if the problem continues, get in touch with us."
            footnote={error.digest ? `Reference: ${error.digest}` : undefined}
        >
            <button
                type="button"
                onClick={reset}
                className="btn-accent min-h-11 shrink-0 whitespace-nowrap font-body text-xs font-bold uppercase tracking-wide hover:bg-brand-orange-light sm:text-sm"
            >
                Try Again
                <RotateCcw aria-hidden="true" className="size-4 shrink-0" />
            </button>

            <ActionButton href="/" variant="outline">
                Back to Home
            </ActionButton>
        </StatusPage>
    );
}   