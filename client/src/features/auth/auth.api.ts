import { http } from "../../api/httpClient";
import type { AuthUser, LoginInput, LoginResponse } from "./auth.types";

export const authApi = {
    login: (input: LoginInput) => http.post<LoginResponse>("/auth/login", input),
    me: () => http.get<AuthUser>("/auth/me")
};
