import { Types } from "mongoose";
import { ExamModel } from "../../exam/exam.model.js";
import { ExamProgressModel } from "../examProgress.model.js";
import { createProgressForCard } from "./createProgressForCard.js";

export const syncCardProgress = async (cardId: Types.ObjectId, deckId: Types.ObjectId): Promise<void> => {
    const examIds = await ExamModel.find({ deckIds: deckId }).distinct("_id");

    await ExamProgressModel.deleteMany({ cardId, examId: { $nin: examIds } });
    await createProgressForCard(cardId, deckId);
};
