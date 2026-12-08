// No verificado por humano
import { LogOut } from "lucide-react";
import { useUserHeader } from "../hooks/useUserHeader";

export const UserHeader = () => {
    const { name, handleLogout } = useUserHeader();

    return (
        <div className="flex items-center justify-between gap-2 border-b border-[#e4e4e4] px-3 py-2">
            <div className="min-w-0">
                <p className="truncate text-sm text-slate-500 font-semibold">{name}</p>
                {/* <p className="truncate text-sm text-slate-500">@{username}</p> */}
            </div>
            <button
                type="button"
                onClick={handleLogout}
                aria-label="Cerrar sesión"
                title="Cerrar sesión"
                className="flex size-7 shrink-0 items-center justify-center rounded-md text-slate-500 hover:bg-red-50 hover:text-red-600"
            >
                <LogOut className="size-4" />
            </button>
        </div>
    );
};
