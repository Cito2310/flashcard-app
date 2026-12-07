import { Types } from "mongoose";
import { ExamModel } from "../../exam/exam.model.js";
import { upsertProgress } from "./upsertProgress.js";

export const createProgressForCard = async (
    cardId: Types.ObjectId | string,
    deckId: Types.ObjectId | string
): Promise<void> => {
    const exams = await ExamModel.find({ status: "active", deckIds: deckId }).select("_id");

    await upsertProgress(exams.map(({ _id }) => ({ examId: _id, cardId })));
};
