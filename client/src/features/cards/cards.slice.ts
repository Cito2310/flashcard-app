import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { fetchCardsByDeck } from "./cards.thunks";
import type { CardsState, DeckCardsState } from "./cards.types";

const initialState: CardsState = {
    byDeckId: {},
    selectedCardId: null
};

const emptyDeckCards: DeckCardsState = {
    items: [],
    status: "idle",
    error: null
};

const cardsSlice = createSlice({
    name: "cards",
    initialState,
    reducers: {
        selectCard: (state, action: PayloadAction<string>) => {
            state.selectedCardId = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCardsByDeck.pending, (state, action) => {
                const current = state.byDeckId[action.meta.arg] ?? emptyDeckCards;
                state.byDeckId[action.meta.arg] = { ...current, status: "loading", error: null };
            })
            .addCase(fetchCardsByDeck.fulfilled, (state, action) => {
                state.byDeckId[action.meta.arg] = { items: action.payload, status: "succeeded", error: null };
            })
            .addCase(fetchCardsByDeck.rejected, (state, action) => {
                const current = state.byDeckId[action.meta.arg] ?? emptyDeckCards;
                state.byDeckId[action.meta.arg] = {
                    ...current,
                    status: "failed",
                    error: action.payload ?? "Unexpected error"
                };
            });
    },
    selectors: {
        selectDeckCards: (state, deckId: string) => state.byDeckId[deckId] ?? emptyDeckCards,
        selectSelectedCardId: (state) => state.selectedCardId
    }
});

export const { selectCard } = cardsSlice.actions;
export const { selectDeckCards, selectSelectedCardId } = cardsSlice.selectors;
export const cardsReducer = cardsSlice.reducer;
