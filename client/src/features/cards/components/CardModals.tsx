import { useCardModals } from "../hooks/useCardModals";
import { CardFormModal } from "./CardFormModal";
import { DeleteCardModal } from "./DeleteCardModal";

export const CardModals = () => {
    const { cardModal, handleClose } = useCardModals();

    if (!cardModal) return null;
    if (cardModal.type === "delete") return <DeleteCardModal card={cardModal.card} onClose={handleClose} />;
    return <CardFormModal mode={cardModal} onClose={handleClose} />;
};
