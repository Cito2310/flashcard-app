import { createAsyncThunk } from "@reduxjs/toolkit";
import { http } from "../../api/httpClient";
import { toErrorMessage } from "../../api/ApiError";
import { tokenStorage } from "./tokenStorage";
import type { AuthUser, LoginInput, LoginResponse } from "./auth.types";

const authApi = {
    login: (input: LoginInput) => http.post<LoginResponse>("/auth/login", input),
    me: () => http.get<AuthUser>("/auth/me")
};

export const login = createAsyncThunk<LoginResponse, LoginInput, { rejectValue: string }>(
    "auth/login",
    async (input, { rejectWithValue }) => {
        try {
            const response = await authApi.login(input);
            tokenStorage.set(response.token);
            return response;
        } catch (error) {
            return rejectWithValue(toErrorMessage(error));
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
            return rejectWithValue(toErrorMessage(error));
        }
    }
);
