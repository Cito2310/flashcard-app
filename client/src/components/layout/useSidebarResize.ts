import { useState, type PointerEvent } from "react";

const MIN_WIDTH = 200;
const MAX_WIDTH = 400;
const DEFAULT_WIDTH = 256;
const STORAGE_KEY = "sidebarWidth";

const clampWidth = (width: number) => Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, width));

const readStoredWidth = () => {
    const stored = Number(localStorage.getItem(STORAGE_KEY));
    return stored > 0 ? clampWidth(stored) : DEFAULT_WIDTH;
};

export const useSidebarResize = () => {
    const [width, setWidth] = useState(readStoredWidth);
    const [isResizing, setIsResizing] = useState(false);

    const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        setIsResizing(true);
    };

    const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
        if (!isResizing) return;
        setWidth(clampWidth(event.clientX));
    };

    const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
        if (!isResizing) return;
        event.currentTarget.releasePointerCapture(event.pointerId);
        setIsResizing(false);
        localStorage.setItem(STORAGE_KEY, String(clampWidth(event.clientX)));
    };

    return {
        width,
        isResizing,
        handleProps: {
            onPointerDown: handlePointerDown,
            onPointerMove: handlePointerMove,
            onPointerUp: handlePointerUp
        }
    };
};
