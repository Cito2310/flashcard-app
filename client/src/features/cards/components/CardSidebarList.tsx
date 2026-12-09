import { StatusText } from "../../../components/ui/StatusText";
import { ContextMenu } from "../../../components/ui/contextMenu/ContextMenu";
import { useCardSidebarList } from "../hooks/useCardSidebarList";
import { useCardContextMenu } from "../hooks/useCardContextMenu";

type CardSidebarListProps = {
    deckId: string;
    isOpen: boolean;
};

export const CardSidebarList = ({ deckId, isOpen }: CardSidebarListProps) => {
    const { cards, isLoading, isEmpty, error, isSelected, handleSelectCard } = useCardSidebarList(deckId, isOpen);
    const { menu, menuItems, closeMenu, openCardMenu, isCardMenuOpen } = useCardContextMenu();

    return (
        <ul className="ml-3.25 max-h-64 space-y-0.5 overflow-y-auto border-l border-[#e4e4e4] py-0.5 pr-1.5 pl-1.5 [scrollbar-width:thin]">
            {isLoading && <li><StatusText>Cargando…</StatusText></li>}
            {error && <li><StatusText variant="error">{error}</StatusText></li>}
            {isEmpty && <li><StatusText>Sin cartas</StatusText></li>}
            {cards.map((card) => (
                <li key={card._id}>
                    <button
                        type="button"
                        onClick={() => handleSelectCard(card._id)}
                        onContextMenu={(event) => openCardMenu(event, card)}
                        aria-current={isSelected(card._id)}
                        className={`block w-full truncate rounded-md px-2 py-1 text-left text-sm hover:bg-black/5 ${isSelected(card._id) ? "bg-black/[0.06] text-slate-800" : "text-slate-600"} ${isCardMenuOpen(card._id) ? "bg-black/5" : ""}`}
                    >
                        {card.front}
                    </button>
                </li>
            ))}
            {menu && <ContextMenu x={menu.x} y={menu.y} items={menuItems} onClose={closeMenu} />}
        </ul>
    );
};
