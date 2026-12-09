import { FieldError } from "./FieldError";

type OptionFieldProps<T extends string> = {
    label: string;
    options: { value: T; label: string }[];
    value: T;
    onChange: (value: T) => void;
    error?: string;
};

export const OptionField = <T extends string>({ label, options, value, onChange, error }: OptionFieldProps<T>) => (
    <div className="space-y-1">
        <span className="text-sm font-medium">{label}</span>
        <div className="grid auto-cols-fr grid-flow-col gap-2">
            {options.map((option) => (
                <button
                    key={option.value}
                    type="button"
                    onClick={() => onChange(option.value)}
                    aria-pressed={value === option.value}
                    className={`rounded-lg border px-3 py-2 text-sm font-medium ${value === option.value ? "border-primary bg-primary/10 text-primary" : "border-[#e4e4e4] text-slate-600 hover:bg-black/5"}`}
                >
                    {option.label}
                </button>
            ))}
        </div>
        <FieldError message={error} />
    </div>
);
