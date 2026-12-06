// No verificado por humano
import { Request, Response } from "express";
import { ExamProgressModel } from "./examProgress.model.js";
import { buildExamSession } from "./buildExamSession.js";
import { findExamOrFail } from "../exam/findExamOrFail.js";
import { CardModel } from "../card/card.model.js";

export const getExamProgress = async (req: Request<{ id: string }>, res: Response) => {
    const exam = await findExamOrFail(req.params.id);
    const progresses = await ExamProgressModel.find({ examId: exam._id });
    res.status(200).json(progresses);
};

export const getExamSession = async (req: Request<{ id: string }>, res: Response) => {
    const exam = await findExamOrFail(req.params.id);

    const [cards, progresses] = await Promise.all([
        CardModel.find({ deckId: { $in: exam.decks } }).sort({ createdAt: 1 }),
        ExamProgressModel.find({ examId: exam._id })
    ]);

    const session = buildExamSession({ cards, progresses, examDate: exam.examDate, now: new Date() });

    res.status(200).json(session);
};
