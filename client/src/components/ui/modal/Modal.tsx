import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useModalDismiss } from "./useModalDismiss";

type ModalProps = {
    title: string;
    onClose: () => void;
    children: ReactNode;
};

export const Modal = ({ title, onClose, children }: ModalProps) => {
    const { handleOverlayMouseDown } = useModalDismiss(onClose);

    return createPortal(
        <div
            onMouseDown={handleOverlayMouseDown}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label={title}
                className="w-full max-w-md rounded-xl border border-[#e4e4e4] bg-white shadow-xl"
            >
                <div className="flex items-center justify-between border-b border-[#e4e4e4] px-4 py-3">
                    <h2 className="font-semibold">{title}</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar"
                        className="flex size-7 items-center justify-center rounded-md text-slate-500 hover:bg-black/5"
                    >
                        <X className="size-4" />
                    </button>
                </div>
                <div className="p-4">{children}</div>
            </div>
        </div>,
        document.body
    );
};
