// No verificado por humano
import { Request, Response } from "express";
import { CreateReviewInput, GetReviewsQuery } from "../../../../shared/flashcard/review.schema.js";
import { ReviewModel } from "./review.model.js";
import { assertCardInExam } from "./assertCardInExam.js";
import { buildReviewsFilter } from "./buildReviewsFilter.js";
import { findExamOrFail } from "../exam/findExamOrFail.js";
import { ExamProgressModel } from "../examProgress/examProgress.model.js";
import { scheduleExamProgress } from "../examProgress/scheduleExamProgress.js";

export const createReview = async (req: Request, res: Response) => {
    const { examId, cardId, rating, responseTimeMs } = req.body as CreateReviewInput;

    const exam = await findExamOrFail(examId);
    await assertCardInExam(cardId, exam);

    const now = new Date();
    const progress =
        (await ExamProgressModel.findOne({ examId, cardId })) ?? new ExamProgressModel({ examId, cardId });

    progress.set(scheduleExamProgress(progress, rating, exam.examDate, now));
    await progress.save();

    const review = await ReviewModel.create({ examId, cardId, rating, responseTimeMs, reviewedAt: now });

    res.status(201).json({ review, examProgress: progress });
};

export const getReviews = async (req: Request, res: Response) => {
    const filter = buildReviewsFilter(req.query as GetReviewsQuery);
    const reviews = await ReviewModel.find(filter).sort({ reviewedAt: -1 });
    res.status(200).json(reviews);
};
