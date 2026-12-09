import { UserHeader } from "../../features/auth/components/UserHeader";
import { DeckSidebarSection } from "../../features/decks/components/DeckSidebarSection";
import { CardSidebarList } from "../../features/cards/components/CardSidebarList";
import { CardModals } from "../../features/cards/components/CardModals";
import { useDeckCardMenuItems } from "../../features/cards/hooks/useDeckCardMenuItems";
import { useSidebarResize } from "./useSidebarResize";

export const Sidebar = () => {
    const { width, isResizing, handleProps } = useSidebarResize();
    const getDeckCardMenuItems = useDeckCardMenuItems();

    return (
        <aside
            style={{ width }}
            className="sticky top-0 flex h-screen shrink-0 flex-col border-r border-[#e4e4e4] bg-[#f6f6f6]"
        >
            <UserHeader />
            <div className="flex-1 overflow-y-auto">
                <DeckSidebarSection
                    renderDeckContent={(deckId, isOpen) => <CardSidebarList deckId={deckId} isOpen={isOpen} />}
                    extraDeckMenuItems={getDeckCardMenuItems}
                />
            </div>
            <CardModals />
            <div
                {...handleProps}
                className={`absolute inset-y-0 -right-0.5 w-1 cursor-col-resize touch-none transition-colors duration-150 ease-out ${isResizing ? "bg-primary" : ""}`}
            />
        </aside>
    );
};
