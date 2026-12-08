import type { Card as SharedCard } from "../../../../shared/flashcard/card.schema";
import type { RequestStatus } from "../../api/requestStatus";
import type { Serialized } from "../../api/serialized";

export type Card = Serialized<SharedCard>;

export type DeckCardsState = {
    items: Card[];
    status: RequestStatus;
    error: string | null;
};

export type CardsState = {
    byDeckId: Record<string, DeckCardsState>;
    selectedCardId: string | null;
};
