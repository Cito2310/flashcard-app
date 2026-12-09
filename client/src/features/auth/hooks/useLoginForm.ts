import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router";
import { loginInputSchema } from "../../../../../shared/auth/auth.schema";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { login } from "../auth.thunks";
import { selectIsAuthenticated } from "../auth.slice";
import type { LoginInput } from "../auth.types";

export const useLoginForm = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const isAuthenticated = useAppSelector(selectIsAuthenticated);
    const form = useForm<LoginInput>({
        resolver: zodResolver(loginInputSchema),
        defaultValues: { username: "", password: "" }
    });

    const handleSubmit = form.handleSubmit(async (values) => {
        const result = await dispatch(login(values));
        if (login.fulfilled.match(result)) navigate("/", { replace: true });
        else form.setError("root", { message: result.payload ?? "Unexpected error" });
    });

    return {
        register: form.register,
        errors: form.formState.errors,
        isSubmitting: form.formState.isSubmitting,
        isAuthenticated,
        handleSubmit
    };
};
