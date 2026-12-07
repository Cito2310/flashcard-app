import { DeckModel } from "../deck.model.js";
import { HttpError } from "../../../middlewares/errorHandler.js";

export const assertDecksExist = async (deckIds: string[]): Promise<void> => {
    const uniqueIds = [...new Set(deckIds)];
    const found = await DeckModel.countDocuments({ _id: { $in: uniqueIds } });
    if (found !== uniqueIds.length) throw new HttpError(404, "Deck not found");
};
