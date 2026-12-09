import type { ComponentProps } from "react";
import { FieldError } from "./FieldError";
import { FieldLabel } from "./FieldLabel";
import { fieldClass } from "./fieldClass";

type TextAreaFieldProps = ComponentProps<"textarea"> & {
    label: string;
    error?: string;
};

export const TextAreaField = ({ label, error, className = "", rows = 4, ...textareaProps }: TextAreaFieldProps) => (
    <label className="block space-y-1">
        <FieldLabel>{label}</FieldLabel>
        <textarea rows={rows} {...textareaProps} className={`${fieldClass} resize-y [scrollbar-width:thin] ${className}`} />
        <FieldError message={error} />
    </label>
);
