import { Request, Response } from "express";
import {
    ExamProgressQuery,
    UpdateExamProgressInput
} from "../../../../shared/flashcard/examProgress.schema.js";
import { ExamProgressModel } from "./examProgress.model.js";
import { HttpError } from "../../middlewares/errorHandler.js";

export const getExamProgress = async (req: Request, res: Response) => {
    const progress = await ExamProgressModel.find(req.query as ExamProgressQuery);
    res.status(200).json(progress);
};

export const updateExamProgress = async (req: Request<{ id: string }>, res: Response) => {
    const progress = await ExamProgressModel.findByIdAndUpdate(req.params.id, req.body as UpdateExamProgressInput, {
        returnDocument: "after",
        runValidators: true
    });
    if (!progress) throw new HttpError(404, "Exam progress not found");

    res.status(200).json(progress);
};
