import type { ComponentProps } from "react";
import { FieldError } from "./FieldError";
import { fieldClass } from "./fieldClass";

type TextAreaFieldProps = ComponentProps<"textarea"> & {
    label: string;
    error?: string;
};

export const TextAreaField = ({ label, error, className = "", rows = 4, ...textareaProps }: TextAreaFieldProps) => (
    <label className="block space-y-1">
        <span className="text-sm font-medium">{label}</span>
        <textarea rows={rows} {...textareaProps} className={`${fieldClass} resize-y ${className}`} />
        <FieldError message={error} />
    </label>
);
