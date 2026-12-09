import { createSlice } from "@reduxjs/toolkit";
import { fetchMe, login } from "./auth.thunks";
import { tokenStorage } from "./tokenStorage";
import type { AuthUser } from "./auth.types";

type AuthState = {
    token: string | null;
    user: AuthUser | null;
    sessionChecked: boolean;
};

const initialToken = tokenStorage.get();

const initialState: AuthState = {
    token: initialToken,
    user: null,
    sessionChecked: initialToken === null
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout: (state) => {
            tokenStorage.clear();
            state.token = null;
            state.user = null;
            state.sessionChecked = true;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.fulfilled, (state, action) => {
                state.token = action.payload.token;
                state.user = action.payload.user;
                state.sessionChecked = true;
            })
            .addCase(fetchMe.fulfilled, (state, action) => {
                state.user = action.payload;
                state.sessionChecked = true;
            })
            .addCase(fetchMe.rejected, (state) => {
                state.token = null;
                state.user = null;
                state.sessionChecked = true;
            });
    },
    selectors: {
        selectIsAuthenticated: (state) => state.token !== null,
        selectSessionChecked: (state) => state.sessionChecked,
        selectUser: (state) => state.user
    }
});

export const { logout } = authSlice.actions;
export const { selectIsAuthenticated, selectSessionChecked, selectUser } = authSlice.selectors;
export const authReducer = authSlice.reducer;
