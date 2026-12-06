import { Types } from "mongoose";
import { ExamProgressModel } from "../examProgress/examProgress.model.js";
import { ReviewModel } from "../review/review.model.js";
import { SessionModel } from "../session/session.model.js";

export const deleteCardRelations = async (cardIds: Types.ObjectId[]): Promise<void> => {
    await Promise.all([
        ExamProgressModel.deleteMany({ cardId: { $in: cardIds } }),
        ReviewModel.deleteMany({ cardId: { $in: cardIds } }),
        SessionModel.updateMany({ queue: { $in: cardIds } }, { $pull: { queue: { $in: cardIds } } })
    ]);
};
