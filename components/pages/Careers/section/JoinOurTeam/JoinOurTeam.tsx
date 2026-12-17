import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Send, ShieldCheck, UploadCloud, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

import {
    joinOurTeamData,
    type JoinOurTeamData,
} from "./Data";
import SectionHeading from "@/components/ui/Heading/SectionHeading";
import Eyebrow from "@/components/ui/Heading/Eyebrow";

export interface FieldOption {
    label: string;
    value: string;
}

export interface ApplicationFieldProps {
    name: string;
    label: string;
    placeholder?: string;
    required?: boolean;
    type?:
    | "text"
    | "email"
    | "tel"
    | "number"
    | "url"
    | "select"
    | "textarea";
    options?: readonly FieldOption[];
    autoComplete?: string;
    className?: string;
}

const fieldStyles = cn(
    "w-full min-w-0 rounded-md",
    "border border-brand-gold/40",
    "bg-brand-paper",
    "px-4 py-3",
    "font-body text-sm text-heading",
    "placeholder:text-description/60",
    "outline-none transition-colors duration-200",
    "focus:border-brand-forest",
    "focus:ring-2 focus:ring-brand-forest/10",
    "sm:text-base"
);

function ApplicationField({
    name,
    label,
    placeholder,
    required = false,
    type = "text",
    options = [],
    autoComplete,
    className,
}: ApplicationFieldProps) {
    return (
        <div
            className={cn(
                "flex min-w-0 flex-col gap-2",
                className
            )}
        >
            <label
                htmlFor={name}
                className={cn(
                    "font-body text-sm font-semibold",
                    "text-heading"
                )}
            >
                {label}

                {required && (
                    <span
                        aria-hidden="true"
                        className="ml-1 text-brand-orange-dark"
                    >
                        *
                    </span>
                )}
            </label>

            {type === "select" ? (
                <div className="relative">
                    <select
                        id={name}
                        name={name}
                        required={required}
                        defaultValue=""
                        className={cn(
                            fieldStyles,
                            "min-h-12 appearance-none",
                            "cursor-pointer pr-10"
                        )}
                    >
                        <option value="" disabled>
                            {placeholder || "Select an option"}
                        </option>

                        {options.map((option) => (
                            <option
                                key={option.value}
                                value={option.value}
                            >
                                {option.label}
                            </option>
                        ))}
                    </select>

                    <ChevronDown
                        aria-hidden="true"
                        className={cn(
                            "pointer-events-none absolute",
                            "right-4 top-1/2 size-4",
                            "-translate-y-1/2 text-brand-gold"
                        )}
                    />
                </div>
            ) : type === "textarea" ? (
                <textarea
                    id={name}
                    name={name}
                    required={required}
                    placeholder={placeholder}
                    rows={5}
                    className={cn(
                        fieldStyles,
                        "min-h-32 resize-y"
                    )}
                />
            ) : (
                <input
                    id={name}
                    name={name}
                    type={type}
                    required={required}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    className={cn(
                        fieldStyles,
                        "min-h-12"
                    )}
                />
            )}
        </div>
    );
}

interface FormSectionHeadingProps {
    icon: LucideIcon;
    title: string;
    required?: boolean;
    className?: string;
}

function FormSectionHeading({
    icon: Icon,
    title,
    required = false,
    className,
}: FormSectionHeadingProps) {
    return (
        <legend
            className={cn(
                "mb-5 w-full",
                "border-b border-brand-gold/30 pb-3",
                "sm:mb-6",
                className
            )}
        >
            <span className="flex items-center gap-3">
                <Icon
                    aria-hidden="true"
                    strokeWidth={1.7}
                    className="size-5 shrink-0 text-brand-gold"
                />

                <span
                    className={cn(
                        "font-heading text-sm font-medium",
                        "uppercase text-brand-forest",
                        "sm:text-base"
                    )}
                >
                    {title}

                    {required && (
                        <span className="ml-1 text-brand-orange-dark">
                            *
                        </span>
                    )}
                </span>
            </span>
        </legend>
    );
}

interface JoinOurTeamProps {
    data?: JoinOurTeamData;
    className?: string;
}

interface ResumeUploadProps {
    name?: string;
    title: string;
    description: string;
    accept?: string;
    required?: boolean;
    className?: string;
}

function ResumeUpload({
    name = "resume",
    title,
    description,
    accept = ".pdf,.doc,.docx",
    required = true,
    className,
}: ResumeUploadProps) {
    return (
        <div
            className={cn(
                "relative flex flex-col items-center",
                "justify-center gap-4",
                "rounded-lg border-2 border-dashed",
                "border-brand-gold/50 bg-brand-ivory",
                "px-4 py-8 text-center",
                "transition-colors duration-300",
                "hover:border-brand-forest",
                "focus-within:border-brand-forest",
                "sm:px-8 sm:py-10",
                className
            )}
        >
            <div
                className={cn(
                    "flex size-14 items-center justify-center",
                    "rounded-full bg-brand-gold/15",
                    "text-brand-forest",
                    "sm:size-16"
                )}
            >
                <UploadCloud
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="size-7 sm:size-8"
                />
            </div>

            <label
                htmlFor={name}
                className="flex cursor-pointer flex-col gap-2"
            >
                <span
                    className={cn(
                        "font-heading text-sm font-medium",
                        "text-brand-forest sm:text-base"
                    )}
                >
                    {title}
                </span>

                <span
                    id={`${name}-description`}
                    className={cn(
                        "font-body text-xs",
                        "text-description sm:text-sm"
                    )}
                >
                    {description}
                </span>
            </label>

            <input
                id={name}
                name={name}
                type="file"
                accept={accept}
                required={required}
                aria-describedby={`${name}-description`}
                className={cn(
                    "block w-full max-w-sm",
                    "cursor-pointer font-body text-xs",
                    "text-description",
                    "file:mr-3 file:cursor-pointer",
                    "file:rounded-md file:border-0",
                    "file:bg-brand-forest",
                    "file:px-4 file:py-2",
                    "file:font-body file:font-medium",
                    "file:text-brand-ivory",
                    "sm:text-sm"
                )}
            />
        </div>
    );
}

const HeadingData = {
    eyebrow: "join our team",
    title: "Job application form",
    description: "Share your details with us and take the next step in your career at Westmount."
}

export default function JoinOurTeam({
    data = joinOurTeamData,
    className,
}: JoinOurTeamProps) {
    const {
        eyebrow,
        title,
        description,
        badge,
        groups,
        resume,
        coverLetter,
        consent,
        submitLabel,
        note,
    } = data;

    return (
        <section
            id="job-application"
            aria-labelledby="job-application-heading"
            className={cn(
                "scroll-mt-28 bg-brand-ivory",
                "py-8 sm:py-12 lg:py-16",
                className
            )}
        >
            <div className="content-area">
                <div
                    className={cn(
                        "mx-auto w-full max-w-6xl",
                        "overflow-hidden rounded-glass",
                        "border border-brand-gold/30",
                        "bg-brand-paper shadow-glass"
                    )}
                >
                    {/* Top Accent Line */}

                    <div
                        aria-hidden="true"
                        className="h-1 w-full bg-brand-gold"
                    />

                    <div
                        className={cn(
                            "flex flex-col gap-6 p-4",
                            "xs:p-5",
                            "sm:gap-8 sm:p-8",
                            "lg:gap-10 lg:p-12"
                        )}
                    >
                        {/* =========================
                            FORM HEADER
                        ========================= */}


                        <header
                            className={cn(
                                "flex flex-col items-start",
                                "gap-4 border-b",
                                "border-brand-gold/40 pb-6",
                                "lg:flex-row lg:items-center",
                                "lg:justify-between"
                            )}
                        >

                            <SectionHeading {...HeadingData} />
                            {/* Recruitment Badge */}

                            <div
                                className={cn(
                                    "inline-flex shrink-0",
                                    "items-center gap-2",
                                    "rounded-md border",
                                    "border-brand-gold/30",
                                    "bg-brand-ivory px-3 py-2",
                                    "sm:px-4 sm:py-3"
                                )}
                            >
                                <ShieldCheck
                                    aria-hidden="true"
                                    className="size-5 text-brand-gold"
                                />

                                <span
                                    className={cn(
                                        "font-body text-xs",
                                        "font-medium text-brand-forest",
                                        "sm:text-sm"
                                    )}
                                >
                                    {badge}
                                </span>
                            </div>
                        </header>
                        {/* =========================
                            APPLICATION FORM
                        ========================= */}

                        <form
                            method="post"
                            encType="multipart/form-data"
                            className={cn(
                                "flex flex-col gap-8",
                                "sm:gap-10"
                            )}
                        >
                            {/* Personal & Professional Details */}

                            {groups.map((group) => (
                                <fieldset
                                    key={group.id}
                                    className="min-w-0"
                                >
                                    <FormSectionHeading
                                        icon={group.icon}
                                        title={group.title}
                                    />

                                    <div
                                        className={cn(
                                            "grid grid-cols-1",
                                            "gap-5",
                                            "sm:grid-cols-2",
                                            "sm:gap-x-6 sm:gap-y-6",
                                            "lg:gap-x-8"
                                        )}
                                    >
                                        {group.fields.map((field) => (
                                            <ApplicationField
                                                key={field.name}
                                                {...field}
                                            />
                                        ))}
                                    </div>
                                </fieldset>
                            ))}

                            {/* =========================
                                RESUME ATTACHMENT
                            ========================= */}

                            <fieldset className="min-w-0">
                                <FormSectionHeading
                                    icon={resume.icon}
                                    title={resume.heading}
                                    required={resume.required}
                                />

                                <div className="flex flex-col gap-6">
                                    <ResumeUpload
                                        name={resume.name}
                                        title={resume.title}
                                        description={resume.description}
                                        accept={resume.accept}
                                        required={resume.required}
                                    />

                                    <ApplicationField
                                        {...coverLetter}
                                    />
                                </div>
                            </fieldset>

                            {/* =========================
                                CONSENT & SUBMIT
                            ========================= */}

                            <div className="flex flex-col gap-5">
                                <label
                                    htmlFor={consent.name}
                                    className={cn(
                                        "flex cursor-pointer",
                                        "items-start gap-3"
                                    )}
                                >
                                    <input
                                        id={consent.name}
                                        name={consent.name}
                                        type="checkbox"
                                        required
                                        className={cn(
                                            "mt-1 size-4 shrink-0",
                                            "cursor-pointer",
                                            "accent-brand-forest"
                                        )}
                                    />

                                    <span
                                        className={cn(
                                            "font-body text-xs",
                                            "leading-relaxed",
                                            "text-description",
                                            "sm:text-sm"
                                        )}
                                    >
                                        {consent.label}{" "}

                                        <Link
                                            href={consent.href}
                                            className={cn(
                                                "font-semibold",
                                                "text-brand-forest",
                                                "underline underline-offset-4",
                                                "hover:text-brand-orange-dark"
                                            )}
                                        >
                                            {consent.linkLabel}
                                        </Link>
                                        .
                                    </span>
                                </label>

                                {/* Static Submit Button */}

                                <button
                                    type="button"
                                    className={cn(
                                        "group flex w-full",
                                        "min-h-12 items-center",
                                        "justify-center gap-3",
                                        "rounded-md",
                                        "bg-brand-forest",
                                        "px-5 py-4",
                                        "font-heading text-xs",
                                        "font-medium uppercase",
                                        "tracking-wide",
                                        "text-brand-ivory",
                                        "transition-colors duration-300",
                                        "hover:bg-brand-charcoal",
                                        "focus-visible:outline-2",
                                        "focus-visible:outline-offset-4",
                                        "focus-visible:outline-brand-forest",
                                        "sm:text-sm"
                                    )}
                                >
                                    <Send
                                        aria-hidden="true"
                                        strokeWidth={1.7}
                                        className={cn(
                                            "size-5 shrink-0",
                                            "motion-safe:transition-transform",
                                            "motion-safe:group-hover:translate-x-1"
                                        )}
                                    />

                                    {submitLabel}
                                </button>

                                <p
                                    className={cn(
                                        "text-center font-body",
                                        "text-xs leading-relaxed",
                                        "text-description",
                                        "sm:text-sm"
                                    )}
                                >
                                    {note}
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}