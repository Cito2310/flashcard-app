import type { LoginInput, User } from "../../../../shared/auth/auth.schema";

export type AuthUser = Pick<User, "_id" | "username" | "name">;

export type LoginResponse = {
    token: string;
    user: AuthUser;
};

export type { LoginInput };
