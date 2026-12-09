import { useCallback, useState, type MouseEvent } from "react";
import type { ContextMenuState } from "./contextMenu.types";

export const useContextMenu = <T>() => {
    const [menu, setMenu] = useState<ContextMenuState<T> | null>(null);

    const openMenu = useCallback((event: MouseEvent, data: T) => {
        event.preventDefault();
        setMenu({ x: event.clientX, y: event.clientY, data });
    }, []);

    const closeMenu = useCallback(() => {
        setMenu(null);
    }, []);

    return { menu, openMenu, closeMenu };
};
