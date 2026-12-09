import { Controller } from "react-hook-form";
import { Modal } from "../../../components/ui/modal/Modal";
import { ModalFooter } from "../../../components/ui/modal/ModalFooter";
import { FieldError } from "../../../components/ui/form/FieldError";
import { TextField } from "../../../components/ui/form/TextField";
import { OptionField } from "../../../components/ui/form/OptionField";
import { useCreateDeckForm } from "../hooks/useCreateDeckForm";
import type { CreateDeckInput } from "../decks.types";

const deckTypeOptions: { value: CreateDeckInput["type"]; label: string }[] = [
    { value: "theory", label: "Teoría" },
    { value: "practice", label: "Práctica" }
];

type CreateDeckModalProps = {
    onClose: () => void;
};

export const CreateDeckModal = ({ onClose }: CreateDeckModalProps) => {
    const { register, control, errors, isSubmitting, handleSubmit, subjectSuggestions, unitSuggestions, selectSuggestion } =
        useCreateDeckForm(onClose);

    return (
        <Modal title="Añadir mazo" onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <TextField
                    label="Materia"
                    autoFocus
                    suggestions={subjectSuggestions}
                    onSuggestionSelect={selectSuggestion("subject")}
                    error={errors.subject?.message}
                    {...register("subject")}
                />
                <TextField
                    label="Unidad"
                    suggestions={unitSuggestions}
                    onSuggestionSelect={selectSuggestion("unit")}
                    error={errors.unit?.message}
                    {...register("unit")}
                />
                <Controller
                    control={control}
                    name="type"
                    render={({ field, fieldState }) => (
                        <OptionField
                            label="Tipo"
                            options={deckTypeOptions}
                            value={field.value}
                            onChange={field.onChange}
                            error={fieldState.error?.message}
                        />
                    )}
                />
                <FieldError message={errors.root?.message} size="sm" />
                <ModalFooter onCancel={onClose} confirmLabel="Crear" pendingLabel="Creando…" isPending={isSubmitting} />
            </form>
        </Modal>
    );
};
