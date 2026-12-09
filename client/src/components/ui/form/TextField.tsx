import { useId, type ComponentProps } from "react";
import { FieldError } from "./FieldError";
import { FieldLabel } from "./FieldLabel";
import { SuggestionList } from "./SuggestionList";
import { fieldClass } from "./fieldClass";
import { useSuggestions } from "./useSuggestions";

type TextFieldProps = ComponentProps<"input"> & {
    label: string;
    error?: string;
    suggestions?: string[];
    onSuggestionSelect?: (value: string) => void;
};

export const TextField = ({
    label,
    error,
    suggestions = [],
    onSuggestionSelect,
    className = "",
    ...inputProps
}: TextFieldProps) => {
    const listId = useId();
    const { matches, isVisible, activeIndex, select, handlers } = useSuggestions(suggestions, onSuggestionSelect, inputProps);
    const hasSuggestions = suggestions.length > 0;

    return (
        <label className="block space-y-1">
            <FieldLabel>{label}</FieldLabel>
            <div className="relative">
                <input
                    type="text"
                    {...inputProps}
                    {...handlers}
                    role={hasSuggestions ? "combobox" : undefined}
                    autoComplete={hasSuggestions ? "off" : inputProps.autoComplete}
                    aria-expanded={hasSuggestions ? isVisible : undefined}
                    aria-controls={isVisible ? listId : undefined}
                    aria-activedescendant={isVisible && activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
                    className={`${fieldClass} ${className}`}
                />
                {isVisible && <SuggestionList id={listId} matches={matches} activeIndex={activeIndex} onSelect={select} />}
            </div>
            <FieldError message={error} />
        </label>
    );
};
