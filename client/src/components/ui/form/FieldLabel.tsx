type FieldLabelProps = {
    children: string;
};

export const FieldLabel = ({ children }: FieldLabelProps) => (
    <span className="ml-1 block text-xs font-medium text-slate-500">{children}</span>
);
