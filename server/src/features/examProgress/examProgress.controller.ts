// No verificado por humano
import { Request, Response } from "express";
import { ExamProgressModel } from "./examProgress.model.js";
import { findExamOrFail } from "../exam/findExamOrFail.js";

export const getExamProgress = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;

    const exam = await findExamOrFail(id);
    const progresses = await ExamProgressModel.find({ examId: exam._id });

    res.status(200).json(progresses);
};
