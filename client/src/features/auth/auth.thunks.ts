import { createAsyncThunk } from "@reduxjs/toolkit";
import { authApi } from "./auth.api";
import { tokenStorage } from "./tokenStorage";
import type { AuthUser, LoginInput, LoginResponse } from "./auth.types";

const toMessage = (error: unknown) => (error instanceof Error ? error.message : "Unexpected error");

export const login = createAsyncThunk<LoginResponse, LoginInput, { rejectValue: string }>(
    "auth/login",
    async (input, { rejectWithValue }) => {
        try {
            const response = await authApi.login(input);
            tokenStorage.set(response.token);
            return response;
        } catch (error) {
            return rejectWithValue(toMessage(error));
        }
    }
);

export const fetchMe = createAsyncThunk<AuthUser, void, { rejectValue: string }>(
    "auth/fetchMe",
    async (_, { rejectWithValue }) => {
        try {
            return await authApi.me();
        } catch (error) {
            tokenStorage.clear();
            return rejectWithValue(toMessage(error));
        }
    }
);
