import type {
    Card as SharedCard,
    CreateCardInput,
    UpdateCardInput
} from "../../../../shared/flashcard/card.schema";
import type { RequestStatus, Serialized } from "../../api/api.types";

export type Card = Serialized<SharedCard>;

export type { CreateCardInput, UpdateCardInput };

export type DeckCardsState = {
    items: Card[];
    status: RequestStatus;
    error: string | null;
};

export type CardModal =
    | { type: "create"; deckId: string }
    | { type: "edit"; card: Card }
    | { type: "delete"; card: Card };

export type CardsState = {
    byDeckId: Record<string, DeckCardsState>;
    selectedCardId: string | null;
    cardModal: CardModal | null;
};
