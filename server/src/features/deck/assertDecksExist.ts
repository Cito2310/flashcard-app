// No verificado por humano
import { DeckModel } from "./deck.model.js";
import { HttpError } from "../../middlewares/errors/HttpError.js";

export const assertDecksExist = async (deckIds: string[]): Promise<void> => {
    const uniqueIds = [...new Set(deckIds)];
    const count = await DeckModel.countDocuments({ _id: { $in: uniqueIds } });
    if (count !== uniqueIds.length) throw new HttpError(400, "Some decks do not exist");
};
