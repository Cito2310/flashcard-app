import { useMemo } from "react";
import { useAppSelector } from "../../../app/hooks";
import { selectDecks } from "../decks.slice";

const unique = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b));

export const useDeckSuggestions = (subject: string) => {
    const decks = useAppSelector(selectDecks);

    return useMemo(() => {
        const normalizedSubject = subject.trim().toLowerCase();
        const matchingDecks = normalizedSubject
            ? decks.filter((deck) => deck.subject.toLowerCase() === normalizedSubject)
            : decks;

        return {
            subjectSuggestions: unique(decks.map((deck) => deck.subject)),
            unitSuggestions: unique(matchingDecks.map((deck) => deck.unit))
        };
    }, [decks, subject]);
};
