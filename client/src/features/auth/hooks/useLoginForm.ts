// No verificado por humano
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { loginInputSchema } from "../../../../../shared/auth/auth.schema";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { login } from "../auth.thunks";
import { selectIsAuthenticated, selectLoginError, selectLoginStatus } from "../auth.slice";

export const useLoginForm = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const isAuthenticated = useAppSelector(selectIsAuthenticated);
    const loginStatus = useAppSelector(selectLoginStatus);
    const loginError = useAppSelector(selectLoginError);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [validationError, setValidationError] = useState<string | null>(null);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const parsed = loginInputSchema.safeParse({ username, password });
        if (!parsed.success) {
            setValidationError(parsed.error.issues[0]?.message ?? "Invalid data");
            return;
        }
        setValidationError(null);
        const result = await dispatch(login(parsed.data));
        if (login.fulfilled.match(result)) navigate("/", { replace: true });
    };

    return {
        username,
        password,
        setUsername,
        setPassword,
        handleSubmit,
        isAuthenticated,
        isLoading: loginStatus === "loading",
        error: validationError ?? loginError
    };
};
