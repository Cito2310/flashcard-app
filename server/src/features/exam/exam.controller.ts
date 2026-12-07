import { Request, Response } from "express";
import { CreateExamInput, ExamQuery, UpdateExamInput } from "../../../../shared/flashcard/exam.schema.js";
import { ExamModel } from "./exam.model.js";
import { SessionModel } from "../session/session.model.js";
import { assertDecksExist } from "../deck/helpers/assertDecksExist.js";
import { HttpError } from "../../middlewares/errorHandler.js";

export const getExams = async (req: Request, res: Response) => {
    const exams = await ExamModel.find(req.query as ExamQuery);
    res.status(200).json(exams);
};

export const createExam = async (req: Request, res: Response) => {
    const body = req.body as CreateExamInput;

    await assertDecksExist(body.deckIds);

    const exam = await ExamModel.create(body);
    res.status(201).json(exam);
};

export const updateExam = async (req: Request<{ id: string }>, res: Response) => {
    const body = req.body as UpdateExamInput;

    if (body.deckIds) await assertDecksExist(body.deckIds);

    const exam = await ExamModel.findByIdAndUpdate(req.params.id, body, {
        returnDocument: "after",
        runValidators: true
    });
    if (!exam) throw new HttpError(404, "Exam not found");

    res.status(200).json(exam);
};

export const deleteExam = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;

    const exam = await ExamModel.findByIdAndDelete(id);
    if (!exam) throw new HttpError(404, "Exam not found");

    await SessionModel.deleteMany({ examId: id });

    res.status(200).json(exam);
};
