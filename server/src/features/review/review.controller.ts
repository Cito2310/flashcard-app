// No verificado por humano
import { Request, Response } from "express";
import { GetReviewsQuery, ReviewInput } from "../../../../shared/flashcard/review.schema.js";
import { ReviewModel } from "./review.model.js";
import { buildReviewsFilter } from "./buildReviewsFilter.js";
import { ExamProgressModel } from "../examProgress/examProgress.model.js";
import { scheduleExamProgress } from "../examProgress/scheduleExamProgress.js";
import { findActiveSessionOrFail } from "../session/findSessionOrFail.js";
import { advanceSessionQueue } from "../session/advanceSessionQueue.js";
import { HttpError } from "../../middlewares/errors/HttpError.js";

export const createReview = async (req: Request, res: Response) => {
    const { sessionId, cardId, rating, responseTimeMs } = req.body as ReviewInput;

    const session = await findActiveSessionOrFail(sessionId);

    const queuedCardId = session.queue.find((queuedId) => queuedId.equals(cardId));
    if (!queuedCardId) throw new HttpError(400, "Card is not in the session queue");

    const { examId } = session;
    const now = new Date();

    const progress =
        (await ExamProgressModel.findOne({ examId, cardId })) ?? new ExamProgressModel({ examId, cardId });

    progress.set(scheduleExamProgress(progress, rating, session.number, now));
    advanceSessionQueue(session, queuedCardId, rating, now);

    await Promise.all([progress.save(), session.save()]);

    const newReview = await ReviewModel.create({ examId, sessionId, cardId, rating, responseTimeMs, reviewedAt: now });

    res.status(201).json({ review: newReview, examProgress: progress, session });
};

export const getReviews = async (req: Request, res: Response) => {
    const filter = buildReviewsFilter(req.query as GetReviewsQuery);

    const reviews = await ReviewModel.find(filter).sort({ reviewedAt: -1 });

    res.status(200).json(reviews);
};
