type FieldErrorProps = {
    message?: string | null;
    size?: "xs" | "sm";
};

export const FieldError = ({ message, size = "xs" }: FieldErrorProps) =>
    message ? <p className={`${size === "xs" ? "text-xs" : "text-sm"} text-red-600`}>{message}</p> : null;
