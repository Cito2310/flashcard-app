import type { CreateDeckInput, Deck as SharedDeck } from "../../../../shared/flashcard/deck.schema";
import type { RequestStatus, Serialized } from "../../api/api.types";

export type Deck = Serialized<SharedDeck>;

export type { CreateDeckInput };

export type DecksState = {
    items: Deck[];
    status: RequestStatus;
    error: string | null;
};
