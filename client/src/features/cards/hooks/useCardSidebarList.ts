import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { fetchCardsByDeck } from "../cards.thunks";
import { selectCard, selectDeckCards, selectSelectedCardId } from "../cards.slice";

export const useCardSidebarList = (deckId: string, isOpen: boolean) => {
    const dispatch = useAppDispatch();
    const { items, status, error } = useAppSelector((state) => selectDeckCards(state, deckId));
    const selectedCardId = useAppSelector(selectSelectedCardId);

    useEffect(() => {
        if (isOpen && status === "idle") dispatch(fetchCardsByDeck(deckId));
    }, [dispatch, deckId, isOpen, status]);

    const handleSelectCard = (cardId: string) => {
        dispatch(selectCard(cardId));
    };

    return {
        cards: items,
        isLoading: status === "loading",
        isEmpty: status === "succeeded" && items.length === 0,
        error,
        isSelected: (cardId: string) => selectedCardId === cardId,
        handleSelectCard
    };
};
