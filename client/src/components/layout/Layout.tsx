import { Outlet } from "react-router";
import { Sidebar } from "./Sidebar";

export const Layout = () => (
    <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1">
            <Outlet />
        </main>
    </div>
);
