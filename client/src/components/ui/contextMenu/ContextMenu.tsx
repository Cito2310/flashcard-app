import { createPortal } from "react-dom";
import { useContextMenuPanel } from "./useContextMenuPanel";
import type { ContextMenuItem } from "./contextMenu.types";

type ContextMenuProps = {
    x: number;
    y: number;
    items: ContextMenuItem[];
    onClose: () => void;
};

export const ContextMenu = ({ x, y, items, onClose }: ContextMenuProps) => {
    const { panelRef, position } = useContextMenuPanel(x, y, onClose);

    return createPortal(
        <div
            ref={panelRef}
            role="menu"
            style={position}
            onContextMenu={(event) => event.preventDefault()}
            className="fixed z-50 min-w-44 rounded-lg border border-[#e4e4e4] bg-white p-1 shadow-lg"
        >
            {items.map(({ label, icon: Icon, onClick, variant = "default" }) => (
                <button
                    key={label}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                        onClick();
                        onClose();
                    }}
                    className={`flex w-full cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm ${variant === "danger" ? "text-red-600 hover:bg-red-50" : "text-slate-700 hover:bg-black/5"}`}
                >
                    {Icon && <Icon className="size-4 shrink-0" />}
                    {label}
                </button>
            ))}
        </div>,
        document.body
    );
};
