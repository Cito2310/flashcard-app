import type { ComponentProps } from "react";
import { FieldError } from "./FieldError";
import { fieldClass } from "./fieldClass";

type TextFieldProps = ComponentProps<"input"> & {
    label: string;
    error?: string;
};

export const TextField = ({ label, error, className = "", ...inputProps }: TextFieldProps) => (
    <label className="block space-y-1">
        <span className="text-sm font-medium">{label}</span>
        <input type="text" {...inputProps} className={`${fieldClass} ${className}`} />
        <FieldError message={error} />
    </label>
);
