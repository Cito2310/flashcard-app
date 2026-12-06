// No verificado por humano
import { Types } from "mongoose";
import { ExamProgressModel } from "../examProgress/examProgress.model.js";
import { ReviewModel } from "../review/review.model.js";

export const deleteCardRelations = async (cardIds: Types.ObjectId[]): Promise<void> => {
    await Promise.all([
        ExamProgressModel.deleteMany({ cardId: { $in: cardIds } }),
        ReviewModel.deleteMany({ cardId: { $in: cardIds } })
    ]);
};
