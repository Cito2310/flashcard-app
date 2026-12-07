import { Request, Response } from "express";
import { CreateReviewInput, ReviewQuery } from "../../../../shared/flashcard/review.schema.js";
import { ReviewModel } from "./review.model.js";
import { getOpenSession } from "../session/helpers/getOpenSession.js";
import { assertCardInExam } from "../examProgress/helpers/assertCardInExam.js";

export const getReviews = async (req: Request, res: Response) => {
    const reviews = await ReviewModel.find(req.query as ReviewQuery).sort({ reviewAt: 1 });
    res.status(200).json(reviews);
};

export const createReview = async (req: Request, res: Response) => {
    const body = req.body as CreateReviewInput;

    const session = await getOpenSession(body.sessionId);

    await assertCardInExam(session.examId, body.cardId);

    const review = await ReviewModel.create({ ...body, examId: session.examId, reviewAt: new Date() });
    res.status(201).json(review);
};
