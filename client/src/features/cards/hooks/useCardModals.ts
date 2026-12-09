import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { closeCardModal, selectCardModal } from "../cards.slice";

export const useCardModals = () => {
    const dispatch = useAppDispatch();
    const cardModal = useAppSelector(selectCardModal);

    const handleClose = useCallback(() => {
        dispatch(closeCardModal());
    }, [dispatch]);

    return { cardModal, handleClose };
};
