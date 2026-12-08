import { UserHeader } from "../../features/auth/components/UserHeader";
import { useSidebarResize } from "./useSidebarResize";

export const Sidebar = () => {
    const { width, isResizing, handleProps } = useSidebarResize();

    return (
        <aside
            style={{ width }}
            className="relative flex min-h-screen shrink-0 flex-col border-r border-[#e4e4e4] bg-[#f6f6f6]"
        >
            <UserHeader />
            <div
                {...handleProps}
                className={`absolute inset-y-0 -right-0.5 w-1 cursor-col-resize touch-none transition-colors duration-150 ease-out ${isResizing ? "bg-primary" : ""}`}
            />
        </aside>
    );
};
