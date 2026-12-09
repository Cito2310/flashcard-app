import { createAsyncThunk } from "@reduxjs/toolkit";
import { toErrorMessage } from "../../api/ApiError";
import { http } from "../../api/httpClient";
import type { Card, CardsState, CreateCardInput, UpdateCardInput } from "./cards.types";

const cardsApi = {
    getCardsByDeck: (deckId: string) => http.get<Card[]>("/cards", { deckId }),
    createCard: (input: CreateCardInput) => http.post<Card>("/cards", input),
    updateCard: (cardId: string, changes: UpdateCardInput) => http.patch<Card>(`/cards/${cardId}`, changes),
    deleteCard: (cardId: string) => http.delete<unknown>(`/cards/${cardId}`)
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

export const createCard = createAsyncThunk<Card, CreateCardInput, { rejectValue: string }>(
    "cards/createCard",
    async (input, { rejectWithValue }) => {
        try {
            return await cardsApi.createCard(input);
        } catch (error) {
            return rejectWithValue(toErrorMessage(error));
        }
    }
);

export const updateCard = createAsyncThunk<
    Card,
    { cardId: string; changes: UpdateCardInput },
    { rejectValue: string }
>("cards/updateCard", async ({ cardId, changes }, { rejectWithValue }) => {
    try {
        return await cardsApi.updateCard(cardId, changes);
    } catch (error) {
        return rejectWithValue(toErrorMessage(error));
    }
});

export const deleteCard = createAsyncThunk<void, Card, { rejectValue: string }>(
    "cards/deleteCard",
    async (card, { rejectWithValue }) => {
        try {
            await cardsApi.deleteCard(card._id);
        } catch (error) {
            return rejectWithValue(toErrorMessage(error));
        }
    }
);
