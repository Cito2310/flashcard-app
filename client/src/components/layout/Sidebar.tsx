import { UserHeader } from "../../features/auth/components/UserHeader";

export const Sidebar = () => (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-[#e4e4e4] bg-[#f6f6f6]">
        <UserHeader />
    </aside>
);
