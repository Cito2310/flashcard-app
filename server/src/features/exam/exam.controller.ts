import { Request, Response } from "express";
import { ExamInput, ExamUpdate } from "../../../../shared/flashcard/exam.schema.js";
import { ExamModel } from "./exam.model.js";
import { findExamOrFail } from "./findExamOrFail.js";
import { assertDecksExist } from "../deck/assertDecksExist.js";
import { ExamProgressModel } from "../examProgress/examProgress.model.js";
import { ReviewModel } from "../review/review.model.js";
import { SessionModel } from "../session/session.model.js";
import { HttpError } from "../../middlewares/errors/HttpError.js";

export const getExams = async (req: Request, res: Response) => {
    const exams = await ExamModel.find().sort({ examDate: 1 });
    res.status(200).json(exams);
};

export const getExam = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;

    const exam = await findExamOrFail(id);

    res.status(200).json(exam);
};

export const createExam = async (req: Request, res: Response) => {
    const bodyExam = req.body as ExamInput;

    await assertDecksExist(bodyExam.decks);

    const newExam = await ExamModel.create({ ...bodyExam, startDate: new Date() });

    res.status(201).json(newExam);
};

export const updateExam = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const { __v, ...bodyExam } = req.body as ExamUpdate;

    const exam = await findExamOrFail(id);

    if (__v !== exam.__v) throw new HttpError(409, "Exam was modified by someone else");

    await assertDecksExist(bodyExam.decks);

    exam.overwrite({ ...bodyExam, startDate: exam.startDate });
    await exam.save();

    res.status(200).json(exam);
};

export const deleteExam = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;

    const exam = await ExamModel.findByIdAndDelete(id);
    if (!exam) throw new HttpError(404, "Exam not found");

    await Promise.all([
        ExamProgressModel.deleteMany({ examId: exam._id }),
        ReviewModel.deleteMany({ examId: exam._id }),
        SessionModel.deleteMany({ examId: exam._id })
    ]);

    res.status(204).send();
};
