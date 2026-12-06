// No verificado por humano
import { Request, Response } from "express";
import { GetActiveSessionQuery, SessionInput } from "../../../../shared/flashcard/session.schema.js";
import { SessionModel } from "./session.model.js";
import { buildSessionQueue } from "./buildSessionQueue.js";
import { getQueueCards } from "./getQueueCards.js";
import { findActiveSessionOrFail } from "./findSessionOrFail.js";
import { findExamOrFail } from "../exam/findExamOrFail.js";
import { CardModel } from "../card/card.model.js";
import { ExamProgressModel } from "../examProgress/examProgress.model.js";
import { HttpError } from "../../middlewares/errors/HttpError.js";

export const getActiveSession = async (req: Request, res: Response) => {
    const { examId } = req.query as GetActiveSessionQuery;

    const session = await SessionModel.findOne({ examId, status: "active" });
    if (!session) {
        res.status(200).json(null);
        return;
    }

    const cards = await getQueueCards(session.queue);

    res.status(200).json({ session, cards });
};

export const startSession = async (req: Request, res: Response) => {
    const { examId } = req.body as SessionInput;

    const exam = await findExamOrFail(examId);

    const activeSession = await SessionModel.exists({ examId, status: "active" });
    if (activeSession) throw new HttpError(409, "There is already an active session for this exam");

    const [lastSession, cards, progresses] = await Promise.all([
        SessionModel.findOne({ examId }).sort({ number: -1 }),
        CardModel.find({ deckId: { $in: exam.decks } }).sort({ createdAt: 1 }),
        ExamProgressModel.find({ examId })
    ]);

    const number = (lastSession?.number ?? 0) + 1;
    const queue = buildSessionQueue({ cards, progresses, sessionNumber: number, newCardsPerSession: exam.newCardsPerSession });
    if (queue.length === 0) throw new HttpError(400, "There are no cards to study");

    const newSession = await SessionModel.create({ examId, number, queue });
    const queueCards = await getQueueCards(newSession.queue);

    res.status(201).json({ session: newSession, cards: queueCards });
};

export const finishSession = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;

    const session = await findActiveSessionOrFail(id);

    session.status = "finished";
    session.finishedAt = new Date();
    await session.save();

    res.status(200).json(session);
};
