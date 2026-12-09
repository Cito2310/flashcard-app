import { Navigate } from "react-router";
import { FieldError } from "../../../components/ui/form/FieldError";
import { TextField } from "../../../components/ui/form/TextField";
import { useLoginForm } from "../hooks/useLoginForm";

export const LoginPage = () => {
    const { register, errors, isSubmitting, isAuthenticated, handleSubmit } = useLoginForm();

    if (isAuthenticated) return <Navigate to="/" replace />;

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-sm space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow"
            >
                <h1 className="text-center text-2xl font-semibold">Iniciar sesión</h1>
                <TextField
                    label="Usuario"
                    autoComplete="username"
                    error={errors.username?.message}
                    {...register("username")}
                />
                <TextField
                    label="Contraseña"
                    type="password"
                    autoComplete="current-password"
                    error={errors.password?.message}
                    {...register("password")}
                />
                <FieldError message={errors.root?.message} size="sm" />
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-lg bg-primary py-2 font-medium text-white hover:bg-primary/90 disabled:opacity-60"
                >
                    {isSubmitting ? "Ingresando..." : "Ingresar"}
                </button>
            </form>
        </div>
    );
};
