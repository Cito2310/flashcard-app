import { Controller } from "react-hook-form";
import { Modal } from "../../../components/ui/modal/Modal";
import { ModalFooter } from "../../../components/ui/modal/ModalFooter";
import { FieldError } from "../../../components/ui/form/FieldError";
import { TextAreaField } from "../../../components/ui/form/TextAreaField";
import { OptionField } from "../../../components/ui/form/OptionField";
import { useCardForm, type CardFormMode } from "../hooks/useCardForm";
import type { CreateCardInput } from "../cards.types";

const cardTypeOptions: { value: CreateCardInput["type"]; label: string }[] = [
    { value: "basic", label: "Básica" },
    { value: "proof", label: "Demostración" },
    { value: "exercise", label: "Ejercicio" }
];

type CardFormModalProps = {
    mode: CardFormMode;
    onClose: () => void;
};

export const CardFormModal = ({ mode, onClose }: CardFormModalProps) => {
    const { register, control, errors, isSubmitting, isEditing, handleSubmit } = useCardForm(mode, onClose);

    return (
        <Modal title={isEditing ? "Editar carta" : "Añadir carta"} onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <TextAreaField label="Frente" autoFocus error={errors.front?.message} {...register("front")} />
                <TextAreaField label="Reverso" error={errors.back?.message} {...register("back")} />
                <Controller
                    control={control}
                    name="type"
                    render={({ field, fieldState }) => (
                        <OptionField
                            label="Tipo"
                            options={cardTypeOptions}
                            value={field.value}
                            onChange={field.onChange}
                            error={fieldState.error?.message}
                        />
                    )}
                />
                <FieldError message={errors.root?.message} size="sm" />
                <ModalFooter
                    onCancel={onClose}
                    confirmLabel={isEditing ? "Guardar" : "Crear"}
                    pendingLabel={isEditing ? "Guardando…" : "Creando…"}
                    isPending={isSubmitting}
                />
            </form>
        </Modal>
    );
};
