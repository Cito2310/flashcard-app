import { createAsyncThunk } from "@reduxjs/toolkit";
import { toErrorMessage } from "../../api/toErrorMessage";
import { http } from "../../api/httpClient";
import type { Deck, DecksState } from "./decks.types";

const decksApi = {
    getDecks: () => http.get<Deck[]>("/decks")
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
