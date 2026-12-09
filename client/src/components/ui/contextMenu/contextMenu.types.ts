import type { LucideIcon } from "lucide-react";

export type ContextMenuItem = {
    label: string;
    icon?: LucideIcon;
    onClick: () => void;
    variant?: "default" | "danger";
};

export type ContextMenuState<T> = {
    x: number;
    y: number;
    data: T;
};
