import axios from "axios";
import { ApiError, parseErrorMessage } from "./ApiError";
import { tokenStorage } from "../features/auth/tokenStorage";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";

let onUnauthorized = () => {};

export const setUnauthorizedHandler = (handler: () => void) => {
    onUnauthorized = handler;
};

const client = axios.create({ baseURL: API_URL });

client.interceptors.request.use((config) => {
    const token = tokenStorage.get();
    if (token) config.headers.set("token", token);
    return config;
});

client.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
        if (!axios.isAxiosError(error)) return Promise.reject(error);
        const status = error.response?.status ?? 0;
        if (status === 401) onUnauthorized();
        const message = error.response ? parseErrorMessage(error.response.data) : error.message;
        return Promise.reject(new ApiError(status, message));
    }
);

export const http = {
    get: async <T>(path: string, params?: Record<string, string>) => (await client.get<T>(path, { params })).data,
    post: async <T>(path: string, body: unknown) => (await client.post<T>(path, body)).data,
    patch: async <T>(path: string, body: unknown) => (await client.patch<T>(path, body)).data,
    delete: async <T>(path: string) => (await client.delete<T>(path)).data
};
