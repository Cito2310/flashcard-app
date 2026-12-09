import { ConfirmModal } from "../../../components/ui/modal/ConfirmModal";
import { useAppDispatch } from "../../../app/hooks";
import { useAsyncAction } from "../../../hooks/useAsyncAction";
import { deleteCard } from "../cards.thunks";
import type { Card } from "../cards.types";

type DeleteCardModalProps = {
    card: Card;
    onClose: () => void;
};

export const DeleteCardModal = ({ card, onClose }: DeleteCardModalProps) => {
    const dispatch = useAppDispatch();
    const { isPending, error, run } = useAsyncAction(() => dispatch(deleteCard(card)), onClose);

    return (
        <ConfirmModal
            title="Borrar carta"
            message="¿Borrar esta carta? También se borrarán su progreso y sus reviews."
            confirmLabel="Borrar"
            pendingLabel="Borrando…"
            isPending={isPending}
            error={error}
            onConfirm={run}
            onClose={onClose}
        />
    );
};
