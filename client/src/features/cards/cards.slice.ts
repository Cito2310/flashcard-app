import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { createCard, deleteCard, fetchCardsByDeck, updateCard } from "./cards.thunks";
import type { CardModal, CardsState, DeckCardsState } from "./cards.types";

const initialState: CardsState = {
    byDeckId: {},
    selectedCardId: null,
    cardModal: null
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
        },
        openCardModal: (state, action: PayloadAction<CardModal>) => {
            state.cardModal = action.payload;
        },
        closeCardModal: (state) => {
            state.cardModal = null;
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
            })
            .addCase(createCard.fulfilled, (state, action) => {
                const deckCards = state.byDeckId[action.payload.deckId];
                if (deckCards?.status === "succeeded") deckCards.items.push(action.payload);
            })
            .addCase(updateCard.fulfilled, (state, action) => {
                const deckCards = state.byDeckId[action.payload.deckId];
                if (!deckCards) return;
                deckCards.items = deckCards.items.map((card) =>
                    card._id === action.payload._id ? action.payload : card
                );
            })
            .addCase(deleteCard.fulfilled, (state, action) => {
                const { _id, deckId } = action.meta.arg;
                const deckCards = state.byDeckId[deckId];
                if (deckCards) deckCards.items = deckCards.items.filter((card) => card._id !== _id);
                if (state.selectedCardId === _id) state.selectedCardId = null;
            });
    },
    selectors: {
        selectDeckCards: (state, deckId: string) => state.byDeckId[deckId] ?? emptyDeckCards,
        selectSelectedCardId: (state) => state.selectedCardId,
        selectCardModal: (state) => state.cardModal
    }
});

export const { selectCard, openCardModal, closeCardModal } = cardsSlice.actions;
export const { selectDeckCards, selectSelectedCardId, selectCardModal } = cardsSlice.selectors;
export const cardsReducer = cardsSlice.reducer;
