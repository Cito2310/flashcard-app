// No verificado por humano
import { Navigate, Outlet } from "react-router";
import { useAuthSession } from "../hooks/useAuthSession";

export const ProtectedRoute = () => {
    const { isAuthenticated, sessionChecked } = useAuthSession();

    if (!isAuthenticated) return <Navigate to="/login" replace />;
    if (!sessionChecked) return <div className="min-h-screen" />;

    return <Outlet />;
};
