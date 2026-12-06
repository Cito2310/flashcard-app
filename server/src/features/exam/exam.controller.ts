// No verificado por humano
import { Request, Response } from "express";
import { CreateExamInput, UpdateExamInput } from "../../../../shared/flashcard/exam.schema.js";
import { ExamModel } from "./exam.model.js";
import { findExamOrFail } from "./findExamOrFail.js";
import { assertDecksExist } from "../deck/assertDecksExist.js";
import { ExamProgressModel } from "../examProgress/examProgress.model.js";
import { ReviewModel } from "../review/review.model.js";
import { HttpError } from "../../middlewares/errors/HttpError.js";

export const getExams = async (_req: Request, res: Response) => {
    const exams = await ExamModel.find().sort({ examDate: 1 });
    res.status(200).json(exams);
};

export const getExam = async (req: Request<{ id: string }>, res: Response) => {
    const exam = await findExamOrFail(req.params.id);
    res.status(200).json(exam);
};

export const createExam = async (req: Request, res: Response) => {
    const body = req.body as CreateExamInput;
    await assertDecksExist(body.decks);

    const exam = await ExamModel.create({ ...body, startDate: new Date() });
    res.status(201).json(exam);
};

export const updateExam = async (req: Request<{ id: string }>, res: Response) => {
    const body = req.body as UpdateExamInput;
    if (body.decks) await assertDecksExist(body.decks);

    const exam = await ExamModel.findByIdAndUpdate(req.params.id, body, {
        returnDocument: "after",
        runValidators: true
    });
    if (!exam) throw new HttpError(404, "Exam not found");

    res.status(200).json(exam);
};

export const deleteExam = async (req: Request<{ id: string }>, res: Response) => {
    const exam = await ExamModel.findByIdAndDelete(req.params.id);
    if (!exam) throw new HttpError(404, "Exam not found");

    await Promise.all([
        ExamProgressModel.deleteMany({ examId: exam._id }),
        ReviewModel.deleteMany({ examId: exam._id })
    ]);

    res.status(200).json(exam);
};
