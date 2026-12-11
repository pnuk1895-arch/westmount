import type { Metadata } from "next";
import ActionButton from "@/components/ui/Button/ActionButton";
import StatusPage from "@/components/ui/StatusPage";

export const metadata: Metadata = {
    title: "Page Not Found",
};

export default function NotFound() {
    return (
        <StatusPage
            code="404"
            eyebrow="Page not found"
            title="This plot isn't on our map."
            description="The page you are looking for may have been moved, renamed or never existed. Let's get you back to somewhere familiar."
        >
            <ActionButton href="/">Back to Home</ActionButton>
            <ActionButton href="/#projects" variant="outline">
                View Projects
            </ActionButton>
        </StatusPage>
    );
}