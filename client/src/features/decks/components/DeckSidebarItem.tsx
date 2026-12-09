import type { MouseEvent, ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import type { Deck } from "../decks.types";

type DeckSidebarItemProps = {
    deck: Deck;
    isOpen: boolean;
    onToggle: () => void;
    onContextMenu: (event: MouseEvent) => void;
    isHighlighted: boolean;
    children: ReactNode;
};

export const DeckSidebarItem = ({ deck, isOpen, onToggle, onContextMenu, isHighlighted, children }: DeckSidebarItemProps) => (
    <div>
        <button
            type="button"
            onClick={onToggle}
            onContextMenu={onContextMenu}
            aria-expanded={isOpen}
            className={`flex w-full items-center gap-1 rounded-md px-1.5 py-1 text-left text-sm text-slate-700 hover:bg-black/5 ${isHighlighted ? "bg-black/5" : ""}`}
        >
            <ChevronRight
                className={`size-3.5 shrink-0 text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-90" : ""}`}
            />
            <span className="truncate">
                {deck.subject} · {deck.unit}
            </span>
        </button>
        <div
            className={`grid transition-[grid-template-rows] duration-200 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        >
            <div className="overflow-hidden">{children}</div>
        </div>
    </div>
);
