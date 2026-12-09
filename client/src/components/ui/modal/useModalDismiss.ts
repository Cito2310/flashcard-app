import type { MouseEvent } from "react";
import { useEscapeKey } from "../../../hooks/useEscapeKey";

export const useModalDismiss = (onClose: () => void) => {
    useEscapeKey(onClose);

    const handleOverlayMouseDown = (event: MouseEvent<HTMLDivElement>) => {
        if (event.target === event.currentTarget) onClose();
    };

    return { handleOverlayMouseDown };
};
