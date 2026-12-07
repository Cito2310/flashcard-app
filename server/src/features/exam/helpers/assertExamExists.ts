import { ExamModel } from "../exam.model.js";
import { HttpError } from "../../../middlewares/errorHandler.js";

export const assertExamExists = async (examId: string): Promise<void> => {
    const exists = await ExamModel.exists({ _id: examId });
    if (!exists) throw new HttpError(404, "Exam not found");
};
