import type { MouseEvent } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { useAppDispatch } from "../../../app/hooks";
import { useContextMenu } from "../../../components/ui/contextMenu/useContextMenu";
import type { ContextMenuItem } from "../../../components/ui/contextMenu/contextMenu.types";
import { openCardModal } from "../cards.slice";
import type { Card } from "../cards.types";

export const useCardContextMenu = () => {
    const dispatch = useAppDispatch();
    const { menu, openMenu, closeMenu } = useContextMenu<Card>();

    const getMenuItems = (card: Card): ContextMenuItem[] => [
        { label: "Editar", icon: Pencil, onClick: () => dispatch(openCardModal({ type: "edit", card })) },
        {
            label: "Borrar carta",
            icon: Trash2,
            onClick: () => dispatch(openCardModal({ type: "delete", card })),
            variant: "danger"
        }
    ];

    return {
        menu,
        menuItems: menu ? getMenuItems(menu.data) : [],
        closeMenu,
        openCardMenu: (event: MouseEvent, card: Card) => openMenu(event, card),
        isCardMenuOpen: (cardId: string) => menu?.data._id === cardId
    };
};
