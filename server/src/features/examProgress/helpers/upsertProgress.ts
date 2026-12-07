import { Types } from "mongoose";
import { ExamProgressModel } from "../examProgress.model.js";

interface ProgressKey {
    examId: Types.ObjectId | string;
    cardId: Types.ObjectId | string;
}

export const upsertProgress = async (keys: ProgressKey[]): Promise<void> => {
    if (keys.length === 0) return;

    await ExamProgressModel.bulkWrite(
        keys.map((key) => ({
            updateOne: {
                filter: key,
                update: { $setOnInsert: key },
                upsert: true
            }
        }))
    );
};
