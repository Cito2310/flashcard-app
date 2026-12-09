import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createCardInputSchema } from "../../../../../shared/flashcard/card.schema";
import { useAppDispatch } from "../../../app/hooks";
import { createCard, updateCard } from "../cards.thunks";
import type { Card, CreateCardInput } from "../cards.types";

export type CardFormMode = { type: "create"; deckId: string } | { type: "edit"; card: Card };

type CardFormValues = Omit<CreateCardInput, "deckId">;

const cardFormSchema = createCardInputSchema.omit({ deckId: true });

const getDefaultValues = (mode: CardFormMode): CardFormValues =>
    mode.type === "edit"
        ? { front: mode.card.front, back: mode.card.back, type: mode.card.type }
        : { front: "", back: "", type: "basic" };

export const useCardForm = (mode: CardFormMode, onDone: () => void) => {
    const dispatch = useAppDispatch();
    const form = useForm<CardFormValues>({
        resolver: zodResolver(cardFormSchema),
        defaultValues: getDefaultValues(mode)
    });

    const save = (values: CardFormValues) =>
        mode.type === "create"
            ? dispatch(createCard({ ...values, deckId: mode.deckId }))
            : dispatch(updateCard({ cardId: mode.card._id, changes: values }));

    const handleSubmit = form.handleSubmit(async (values) => {
        const result = await save(values);
        if (result.meta.requestStatus === "fulfilled") onDone();
        else form.setError("root", { message: (result.payload as string | undefined) ?? "Unexpected error" });
    });

    return {
        register: form.register,
        control: form.control,
        errors: form.formState.errors,
        isSubmitting: form.formState.isSubmitting,
        isEditing: mode.type === "edit",
        handleSubmit
    };
};
