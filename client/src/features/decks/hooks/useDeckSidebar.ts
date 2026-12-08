import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { fetchDecks } from "../decks.thunks";
import { selectDecks, selectDecksError, selectDecksStatus } from "../decks.slice";

export const useDeckSidebar = () => {
    const dispatch = useAppDispatch();
    const decks = useAppSelector(selectDecks);
    const status = useAppSelector(selectDecksStatus);
    const error = useAppSelector(selectDecksError);
    const [openDeckIds, setOpenDeckIds] = useState<Set<string>>(() => new Set());
    const [isSectionOpen, setIsSectionOpen] = useState(true);

    useEffect(() => {
        if (status === "idle") dispatch(fetchDecks());
    }, [dispatch, status]);

    const toggleSection = () => {
        setIsSectionOpen((current) => !current);
    };

    const toggleDeck = (deckId: string) => {
        setOpenDeckIds((current) => {
            const next = new Set(current);
            if (next.has(deckId)) next.delete(deckId);
            else next.add(deckId);
            return next;
        });
    };

    const isDeckOpen = (deckId: string) => openDeckIds.has(deckId);

    return {
        decks,
        isLoading: status === "idle" || status === "loading",
        error,
        isSectionOpen,
        toggleSection,
        isDeckOpen,
        toggleDeck
    };
};
