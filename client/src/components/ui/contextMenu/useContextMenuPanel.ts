import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useEscapeKey } from "../../../hooks/useEscapeKey";

const VIEWPORT_MARGIN = 8;

export const useContextMenuPanel = (x: number, y: number, onClose: () => void) => {
    const panelRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ left: x, top: y });

    useEscapeKey(onClose);

    useLayoutEffect(() => {
        const panel = panelRef.current;
        if (!panel) return;
        const { width, height } = panel.getBoundingClientRect();
        setPosition({
            left: Math.max(VIEWPORT_MARGIN, Math.min(x, window.innerWidth - width - VIEWPORT_MARGIN)),
            top: Math.max(VIEWPORT_MARGIN, Math.min(y, window.innerHeight - height - VIEWPORT_MARGIN))
        });
    }, [x, y]);

    useEffect(() => {
        const handlePointerDown = (event: PointerEvent) => {
            if (!panelRef.current?.contains(event.target as Node)) onClose();
        };

        document.addEventListener("pointerdown", handlePointerDown);
        window.addEventListener("scroll", onClose, true);
        window.addEventListener("resize", onClose);

        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            window.removeEventListener("scroll", onClose, true);
            window.removeEventListener("resize", onClose);
        };
    }, [onClose]);

    return { panelRef, position };
};
