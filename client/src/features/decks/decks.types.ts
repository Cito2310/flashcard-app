import type { Deck as SharedDeck } from "../../../../shared/flashcard/deck.schema";
import type { RequestStatus } from "../../api/requestStatus";
import type { Serialized } from "../../api/serialized";

export type Deck = Serialized<SharedDeck>;

export type DecksState = {
    items: Deck[];
    status: RequestStatus;
    error: string | null;
};
