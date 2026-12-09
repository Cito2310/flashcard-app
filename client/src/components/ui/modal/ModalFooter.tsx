type ModalFooterProps = {
    onCancel: () => void;
    onConfirm?: () => void;
    confirmLabel: string;
    pendingLabel: string;
    isPending: boolean;
    variant?: "primary" | "danger";
};

export const ModalFooter = ({
    onCancel,
    onConfirm,
    confirmLabel,
    pendingLabel,
    isPending,
    variant = "primary"
}: ModalFooterProps) => (
    <div className="flex justify-end gap-2 pt-2">
        <button
            type="button"
            onClick={onCancel}
            className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-black/5"
        >
            Cancelar
        </button>
        <button
            type={onConfirm ? "button" : "submit"}
            onClick={onConfirm}
            disabled={isPending}
            className={`rounded-md px-3 py-1.5 text-sm font-medium text-white disabled:opacity-60 ${variant === "danger" ? "bg-red-600 hover:bg-red-700" : "bg-primary hover:bg-primary/90"}`}
        >
            {isPending ? pendingLabel : confirmLabel}
        </button>
    </div>
);
