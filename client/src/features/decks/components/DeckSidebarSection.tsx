import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { StatusText } from "../../../components/ui/StatusText";
import { useDeckSidebar } from "../hooks/useDeckSidebar";
import { DeckSidebarItem } from "./DeckSidebarItem";

type DeckSidebarSectionProps = {
    renderDeckContent: (deckId: string, isOpen: boolean) => ReactNode;
};

export const DeckSidebarSection = ({ renderDeckContent }: DeckSidebarSectionProps) => {
    const { decks, isLoading, error, isSectionOpen, toggleSection, isDeckOpen, toggleDeck } = useDeckSidebar();

    return (
        <section className="p-2">
            <button
                type="button"
                onClick={toggleSection}
                aria-expanded={isSectionOpen}
                className="group flex w-full items-center gap-1 rounded-md px-1.5 py-1 text-left text-xs font-semibold uppercase tracking-wide text-slate-500"
            >
                <ChevronRight
                    className={`size-3.5 shrink-0 text-slate-400 opacity-0 transition-[opacity,transform] duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 ${isSectionOpen ? "rotate-90" : ""}`}
                />
                Mis mazos
            </button>
            <div
                className={`grid transition-[grid-template-rows] duration-200 ease-out ${isSectionOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
                <div className="overflow-hidden">
                    <div className="space-y-0.5 pt-0.5">
                        {isLoading && <StatusText>Cargando…</StatusText>}
                        {error && <StatusText variant="error">{error}</StatusText>}
                        {!isLoading && !error && decks.length === 0 && <StatusText>Sin mazos</StatusText>}
                        {decks.map((deck) => (
                            <DeckSidebarItem
                                key={deck._id}
                                deck={deck}
                                isOpen={isDeckOpen(deck._id)}
                                onToggle={() => toggleDeck(deck._id)}
                            >
                                {renderDeckContent(deck._id, isDeckOpen(deck._id))}
                            </DeckSidebarItem>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
