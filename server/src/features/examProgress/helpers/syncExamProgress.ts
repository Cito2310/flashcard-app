import { Types } from "mongoose";
import { CardModel } from "../../card/card.model.js";
import { ExamProgressModel } from "../examProgress.model.js";
import { createProgressForExam } from "./createProgressForExam.js";

interface SyncExamProgressParams {
    examId: Types.ObjectId;
    previousDeckIds: Types.ObjectId[];
    currentDeckIds: Types.ObjectId[];
    active: boolean;
}

const difference = (from: Types.ObjectId[], exclude: Types.ObjectId[]): Types.ObjectId[] =>
    from.filter((id) => !exclude.some((other) => other.equals(id)));

export const syncExamProgress = async ({
    examId,
    previousDeckIds,
    currentDeckIds,
    active
}: SyncExamProgressParams): Promise<void> => {
    const removedDeckIds = difference(previousDeckIds, currentDeckIds);
    const addedDeckIds = difference(currentDeckIds, previousDeckIds);

    if (removedDeckIds.length > 0) {
        const removedCardIds = await CardModel.find({ deckId: { $in: removedDeckIds } }).distinct("_id");
        await ExamProgressModel.deleteMany({ examId, cardId: { $in: removedCardIds } });
    }

    if (active) await createProgressForExam(examId, addedDeckIds);
};
