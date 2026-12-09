import { createSlice } from "@reduxjs/toolkit";
import { createDeck, deleteDeck, fetchDecks } from "./decks.thunks";
import type { DecksState } from "./decks.types";

const initialState: DecksState = {
    items: [],
    status: "idle",
    error: null
};

const decksSlice = createSlice({
    name: "decks",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchDecks.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(fetchDecks.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.items = action.payload;
            })
            .addCase(fetchDecks.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload ?? "Unexpected error";
            })
            .addCase(createDeck.fulfilled, (state, action) => {
                state.items.push(action.payload);
            })
            .addCase(deleteDeck.fulfilled, (state, action) => {
                state.items = state.items.filter((deck) => deck._id !== action.payload);
            });
    },
    selectors: {
        selectDecks: (state) => state.items,
        selectDecksStatus: (state) => state.status,
        selectDecksError: (state) => state.error
    }
});

export const { selectDecks, selectDecksStatus, selectDecksError } = decksSlice.selectors;
export const decksReducer = decksSlice.reducer;
