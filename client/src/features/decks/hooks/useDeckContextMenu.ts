import { useCallback, useState, type MouseEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useContextMenu } from "../../../components/ui/contextMenu/useContextMenu";
import type { ContextMenuItem } from "../../../components/ui/contextMenu/contextMenu.types";

type DeckMenuTarget = { type: "section" } | { type: "deck"; deckId: string };

type DeckModal = { type: "create" } | { type: "delete"; deckId: string } | null;

export const useDeckContextMenu = (getExtraDeckItems: (deckId: string) => ContextMenuItem[]) => {
    const { menu, openMenu, closeMenu } = useContextMenu<DeckMenuTarget>();
    const [deckModal, setDeckModal] = useState<DeckModal>(null);

    const closeDeckModal = useCallback(() => {
        setDeckModal(null);
    }, []);

    const getMenuItems = (): ContextMenuItem[] => {
        if (menu?.data.type !== "deck") {
            return [{ label: "Añadir mazo", icon: Plus, onClick: () => setDeckModal({ type: "create" }) }];
        }
        const { deckId } = menu.data;
        return [
            ...getExtraDeckItems(deckId),
            {
                label: "Borrar mazo",
                icon: Trash2,
                onClick: () => setDeckModal({ type: "delete", deckId }),
                variant: "danger"
            }
        ];
    };

    const isDeckMenuOpen = (deckId: string) => menu?.data.type === "deck" && menu.data.deckId === deckId;

    return {
        menu,
        menuItems: getMenuItems(),
        closeMenu,
        openSectionMenu: (event: MouseEvent) => openMenu(event, { type: "section" }),
        openDeckMenu: (event: MouseEvent, deckId: string) => openMenu(event, { type: "deck", deckId }),
        isDeckMenuOpen,
        deckModal,
        closeDeckModal
    };
};
