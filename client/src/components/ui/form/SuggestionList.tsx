type SuggestionListProps = {
    id: string;
    matches: string[];
    activeIndex: number;
    onSelect: (value: string) => void;
};

export const SuggestionList = ({ id, matches, activeIndex, onSelect }: SuggestionListProps) => (
    <ul
        id={id}
        role="listbox"
        className="absolute inset-x-0 top-full z-10 mt-1 max-h-48 overflow-y-auto rounded-lg border border-[#e4e4e4] bg-white p-1 shadow-lg [scrollbar-width:thin]"
    >
        {matches.map((match, index) => (
            <li
                key={match}
                id={`${id}-${index}`}
                role="option"
                aria-selected={index === activeIndex}
                onMouseDown={(event) => {
                    event.preventDefault();
                    onSelect(match);
                }}
                className={`cursor-pointer truncate rounded-md px-2 py-1.5 text-sm text-slate-700 hover:bg-black/5 ${index === activeIndex ? "bg-black/5" : ""}`}
            >
                {match}
            </li>
        ))}
    </ul>
);
