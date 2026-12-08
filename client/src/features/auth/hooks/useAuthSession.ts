// No verificado por humano
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { fetchMe } from "../auth.thunks";
import { selectIsAuthenticated, selectSessionChecked } from "../auth.slice";

export const useAuthSession = () => {
    const dispatch = useAppDispatch();
    const isAuthenticated = useAppSelector(selectIsAuthenticated);
    const sessionChecked = useAppSelector(selectSessionChecked);

    useEffect(() => {
        if (isAuthenticated && !sessionChecked) dispatch(fetchMe());
    }, [dispatch, isAuthenticated, sessionChecked]);

    return { isAuthenticated, sessionChecked };
};
