import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface BaseProps {
    id: string;
    label: string;
    required?: boolean;
    className?: string;
}

interface InputFieldProps extends BaseProps {
    as?: "input";
    type?: "text" | "tel" | "email";
    placeholder: string;
    autoComplete?: string;
}

interface TextareaFieldProps extends BaseProps {
    as: "textarea";
    placeholder: string;
    rows?: number;
}

interface SelectFieldProps extends BaseProps {
    as: "select";
    options: readonly string[];
}

type FormFieldProps = InputFieldProps | TextareaFieldProps | SelectFieldProps;

const controlClasses = cn(
    "w-full rounded-sm border border-brand-forest/30 bg-brand-white px-4",
    "font-body text-sm text-brand-charcoal md:text-base",
    "placeholder:text-muted-foreground",
    "transition-colors duration-300",
    "hover:border-brand-forest/60 focus:border-brand-orange"
);

/** Labelled form control: text input, textarea or select. */
export default function FormField(props: FormFieldProps) {
    const { id, label, required, className } = props;

    return (
        <div className={cn("flex flex-col gap-2", className)}>
            <label htmlFor={id} className="font-body text-sm font-semibold text-heading">
                {label}
                {required ? (
                    <span aria-hidden="true" className="ml-1 text-brand-orange-dark">
                        *
                    </span>
                ) : null}
            </label>

            {props.as === "textarea" ? (
                <textarea
                    id={id}
                    name={id}
                    rows={props.rows ?? 5}
                    required={required}
                    placeholder={props.placeholder}
                    className={cn(controlClasses, "min-h-36 resize-y py-3")}
                />
            ) : props.as === "select" ? (
                <div className="relative">
                    <select
                        id={id}
                        name={id}
                        required={required}
                        className={cn(controlClasses, "h-12 appearance-none pr-10")}
                    >
                        {props.options.map((option) => (
                            <option key={option}>{option}</option>
                        ))}
                    </select>
                    <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-brand-forest"
                    />
                </div>
            ) : (
                <input
                    id={id}
                    name={id}
                    type={props.type ?? "text"}
                    required={required}
                    placeholder={props.placeholder}
                    autoComplete={props.autoComplete}
                    className={cn(controlClasses, "h-12")}
                />
            )}
        </div>
    );
}
