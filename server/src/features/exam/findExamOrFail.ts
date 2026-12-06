// No verificado por humano
import { ExamModel } from "./exam.model.js";
import { HttpError } from "../../middlewares/errors/HttpError.js";

export const findExamOrFail = async (id: string) => {
    const exam = await ExamModel.findById(id);
    if (!exam) throw new HttpError(404, "Exam not found");
    return exam;
};
