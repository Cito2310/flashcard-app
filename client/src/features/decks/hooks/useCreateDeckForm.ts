import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createDeckInputSchema } from "../../../../../shared/flashcard/deck.schema";
import { useAppDispatch } from "../../../app/hooks";
import { createDeck } from "../decks.thunks";
import type { CreateDeckInput } from "../decks.types";

export const useCreateDeckForm = (onCreated: () => void) => {
    const dispatch = useAppDispatch();
    const form = useForm<CreateDeckInput>({
        resolver: zodResolver(createDeckInputSchema),
        defaultValues: { subject: "", unit: "", type: "theory" }
    });

    const handleSubmit = form.handleSubmit(async (values) => {
        const result = await dispatch(createDeck(values));
        if (createDeck.fulfilled.match(result)) onCreated();
        else form.setError("root", { message: result.payload ?? "Unexpected error" });
    });

    return {
        register: form.register,
        control: form.control,
        errors: form.formState.errors,
        isSubmitting: form.formState.isSubmitting,
        handleSubmit
    };
};
