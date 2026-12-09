import { useMemo, useState, type ComponentProps, type FocusEvent, type ChangeEvent, type KeyboardEvent } from "react";

type InputHandlers = Pick<ComponentProps<"input">, "onFocus" | "onBlur" | "onChange" | "onKeyDown">;

export const useSuggestions = (
    suggestions: string[],
    onSelect: ((value: string) => void) | undefined,
    inputHandlers: InputHandlers
) => {
    const [query, setQuery] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);

    const matches = useMemo(() => {
        const normalizedQuery = query.trim().toLowerCase();
        return suggestions.filter((suggestion) => {
            const normalizedSuggestion = suggestion.toLowerCase();
            return normalizedSuggestion.includes(normalizedQuery) && normalizedSuggestion !== normalizedQuery;
        });
    }, [suggestions, query]);

    const isVisible = isOpen && matches.length > 0;

    const open = () => {
        setIsOpen(true);
        setActiveIndex(-1);
    };

    const close = () => {
        setIsOpen(false);
        setActiveIndex(-1);
    };

    const select = (value: string) => {
        onSelect?.(value);
        setQuery(value);
        close();
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (!isVisible) return;
        if (event.key === "ArrowDown") {
            event.preventDefault();
            setActiveIndex((index) => (index + 1) % matches.length);
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setActiveIndex((index) => (index <= 0 ? matches.length - 1 : index - 1));
        } else if (event.key === "Enter" && activeIndex >= 0) {
            event.preventDefault();
            select(matches[activeIndex]);
        } else if (event.key === "Escape") {
            event.stopPropagation();
            close();
        }
    };

    const handlers = {
        onFocus: (event: FocusEvent<HTMLInputElement>) => {
            inputHandlers.onFocus?.(event);
            setQuery(event.currentTarget.value);
            open();
        },
        onBlur: (event: FocusEvent<HTMLInputElement>) => {
            inputHandlers.onBlur?.(event);
            close();
        },
        onChange: (event: ChangeEvent<HTMLInputElement>) => {
            inputHandlers.onChange?.(event);
            setQuery(event.currentTarget.value);
            open();
        },
        onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => {
            inputHandlers.onKeyDown?.(event);
            handleKeyDown(event);
        }
    };

    return { matches, isVisible, activeIndex, select, handlers };
};
