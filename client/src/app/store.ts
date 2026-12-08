import { configureStore } from "@reduxjs/toolkit";
import { authReducer, logout } from "../features/auth/auth.slice";
import { setUnauthorizedHandler } from "../api/httpClient";

export const store = configureStore({
    reducer: {
        auth: authReducer
    }
});

setUnauthorizedHandler(() => store.dispatch(logout()));

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
