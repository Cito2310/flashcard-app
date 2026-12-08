import { configureStore } from "@reduxjs/toolkit";
import { authReducer, logout } from "../features/auth/auth.slice";
import { decksReducer } from "../features/decks/decks.slice";
import { cardsReducer } from "../features/cards/cards.slice";
import { setUnauthorizedHandler } from "../api/httpClient";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        decks: decksReducer,
        cards: cardsReducer
    }
});

setUnauthorizedHandler(() => store.dispatch(logout()));

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
