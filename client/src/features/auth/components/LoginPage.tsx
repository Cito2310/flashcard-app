// No verificado por humano
import { Navigate } from "react-router";
import { useLoginForm } from "../hooks/useLoginForm";

export const LoginPage = () => {
    const { username, password, setUsername, setPassword, handleSubmit, isAuthenticated, isLoading, error } =
        useLoginForm();

    if (isAuthenticated) return <Navigate to="/" replace />;

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 rounded-xl bg-white p-6 shadow">
                <h1 className="text-center text-2xl font-semibold">Iniciar sesión</h1>
                <label className="block space-y-1">
                    <span className="text-sm font-medium">Usuario</span>
                    <input
                        type="text"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                        autoComplete="username"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"
                    />
                </label>
                <label className="block space-y-1">
                    <span className="text-sm font-medium">Contraseña</span>
                    <input
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        autoComplete="current-password"
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"
                    />
                </label>
                {error && <p className="text-sm text-red-600">{error}</p>}
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
                >
                    {isLoading ? "Ingresando..." : "Ingresar"}
                </button>
            </form>
        </div>
    );
};
