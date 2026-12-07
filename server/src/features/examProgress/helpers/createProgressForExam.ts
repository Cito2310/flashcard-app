import { Types } from "mongoose";
import { CardModel } from "../../card/card.model.js";
import { upsertProgress } from "./upsertProgress.js";

export const createProgressForExam = async (
    examId: Types.ObjectId | string,
    deckIds: (Types.ObjectId | string)[]
): Promise<void> => {
    if (deckIds.length === 0) return;

    const cards = await CardModel.find({ deckId: { $in: deckIds } }).select("_id");

    await upsertProgress(cards.map(({ _id }) => ({ examId, cardId: _id })));
};
