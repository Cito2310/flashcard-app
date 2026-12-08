type StatusTextProps = {
    children: string;
    variant?: "muted" | "error";
};

export const StatusText = ({ children, variant = "muted" }: StatusTextProps) => (
    <p className={`px-2 py-1 text-xs ${variant === "error" ? "text-red-600" : "text-slate-400"}`}>{children}</p>
);
