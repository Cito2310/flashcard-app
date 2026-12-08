import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { logout, selectUser } from "../auth.slice";

export const useUserHeader = () => {
    const dispatch = useAppDispatch();
    const user = useAppSelector(selectUser);

    const handleLogout = () => {
        dispatch(logout());
    };

    return {
        name: user?.name ?? "",
        username: user?.username ?? "",
        handleLogout
    };
};
