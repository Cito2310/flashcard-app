import { FieldError } from "../form/FieldError";
import { Modal } from "./Modal";
import { ModalFooter } from "./ModalFooter";

type ConfirmModalProps = {
    title: string;
    message: string;
    confirmLabel: string;
    pendingLabel: string;
    isPending: boolean;
    error: string | null;
    onConfirm: () => void;
    onClose: () => void;
};

export const ConfirmModal = ({
    title,
    message,
    confirmLabel,
    pendingLabel,
    isPending,
    error,
    onConfirm,
    onClose
}: ConfirmModalProps) => (
    <Modal title={title} onClose={onClose}>
        <div className="space-y-4">
            <p className="text-sm text-slate-600">{message}</p>
            <FieldError message={error} size="sm" />
            <ModalFooter
                onCancel={onClose}
                onConfirm={onConfirm}
                confirmLabel={confirmLabel}
                pendingLabel={pendingLabel}
                isPending={isPending}
                variant="danger"
            />
        </div>
    </Modal>
);
