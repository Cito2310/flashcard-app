import { createAsyncThunk } from "@reduxjs/toolkit";
import { toErrorMessage } from "../../api/ApiError";
import { http } from "../../api/httpClient";
import type { CreateDeckInput, Deck, DecksState } from "./decks.types";

const decksApi = {
    getDecks: () => http.get<Deck[]>("/decks"),
    createDeck: (input: CreateDeckInput) => http.post<Deck>("/decks", input),
    deleteDeck: (deckId: string) => http.delete<unknown>(`/decks/${deckId}`)
};

export const fetchDecks = createAsyncThunk<Deck[], void, { rejectValue: string; state: { decks: DecksState } }>(
    "decks/fetchDecks",
    async (_, { rejectWithValue }) => {
        try {
            return await decksApi.getDecks();
        } catch (error) {
            return rejectWithValue(toErrorMessage(error));
        }
    },
    {
        condition: (_, { getState }) => getState().decks.status !== "loading"
    }
);

export const createDeck = createAsyncThunk<Deck, CreateDeckInput, { rejectValue: string }>(
    "decks/createDeck",
    async (input, { rejectWithValue }) => {
        try {
            return await decksApi.createDeck(input);
        } catch (error) {
            return rejectWithValue(toErrorMessage(error));
        }
    }
);

export const deleteDeck = createAsyncThunk<string, string, { rejectValue: string }>(
    "decks/deleteDeck",
    async (deckId, { rejectWithValue }) => {
        try {
            await decksApi.deleteDeck(deckId);
            return deckId;
        } catch (error) {
            return rejectWithValue(toErrorMessage(error));
        }
    }
);
