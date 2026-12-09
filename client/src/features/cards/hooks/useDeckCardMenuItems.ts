import { Plus } from "lucide-react";
import { useAppDispatch } from "../../../app/hooks";
import { openCardModal } from "../cards.slice";
import type { ContextMenuItem } from "../../../components/ui/contextMenu/contextMenu.types";

export const useDeckCardMenuItems = () => {
    const dispatch = useAppDispatch();

    return (deckId: string): ContextMenuItem[] => [
        {
            label: "Añadir carta",
            icon: Plus,
            onClick: () => dispatch(openCardModal({ type: "create", deckId }))
        }
    ];
};
