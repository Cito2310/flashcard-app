import { Types } from "mongoose";
import { ExamProgressModel } from "../examProgress.model.js";
import { HttpError } from "../../../middlewares/errorHandler.js";

export const assertCardInExam = async (examId: Types.ObjectId, cardId: string): Promise<void> => {
    const exists = await ExamProgressModel.exists({ examId, cardId });
    if (!exists) throw new HttpError(404, "Card is not part of this exam");
};
