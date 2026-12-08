import { createAsyncThunk } from "@reduxjs/toolkit";
import { toErrorMessage } from "../../api/toErrorMessage";
import { http } from "../../api/httpClient";
import type { Card, CardsState } from "./cards.types";

const cardsApi = {
    getCardsByDeck: (deckId: string) => http.get<Card[]>("/cards", { deckId })
};

export const fetchCardsByDeck = createAsyncThunk<
    Card[],
    string,
    { rejectValue: string; state: { cards: CardsState } }
>(
    "cards/fetchCardsByDeck",
    async (deckId, { rejectWithValue }) => {
        try {
            return await cardsApi.getCardsByDeck(deckId);
        } catch (error) {
            return rejectWithValue(toErrorMessage(error));
        }
    },
    {
        condition: (deckId, { getState }) => getState().cards.byDeckId[deckId]?.status !== "loading"
    }
);
