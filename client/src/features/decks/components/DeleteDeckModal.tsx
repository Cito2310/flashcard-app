import { ConfirmModal } from "../../../components/ui/modal/ConfirmModal";
import { useAppDispatch } from "../../../app/hooks";
import { useAsyncAction } from "../../../hooks/useAsyncAction";
import { deleteDeck } from "../decks.thunks";
import type { Deck } from "../decks.types";

type DeleteDeckModalProps = {
    deck: Deck;
    onClose: () => void;
};

export const DeleteDeckModal = ({ deck, onClose }: DeleteDeckModalProps) => {
    const dispatch = useAppDispatch();
    const { isPending, error, run } = useAsyncAction(() => dispatch(deleteDeck(deck._id)), onClose);

    return (
        <ConfirmModal
            title="Borrar mazo"
            message={`¿Borrar «${deck.subject} · ${deck.unit}»? También se borrarán sus cartas, progreso y reviews.`}
            confirmLabel="Borrar"
            pendingLabel="Borrando…"
            isPending={isPending}
            error={error}
            onConfirm={run}
            onClose={onClose}
        />
    );
};
