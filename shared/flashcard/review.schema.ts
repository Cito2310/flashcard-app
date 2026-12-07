import { z } from "zod";
import { auditableSchema } from "../common/auditable.schema.js";
import { objectIdSchema } from "../common/common.schema.js";

export const RATINGS = ["again", "hard", "good", "easy"] as const;

export const ratingSchema = z.enum(RATINGS);

export const reviewSchema = z
    .object({
        _id: objectIdSchema,
        examId: objectIdSchema,
        cardId: objectIdSchema,
        sessionId: objectIdSchema,
        rating: ratingSchema,
        reviewAt: z.coerce.date(),
        msTaken: z.number().int().min(0)
    })
    .extend(auditableSchema.shape);

export const createReviewInputSchema = reviewSchema.pick({
    sessionId: true,
    cardId: true,
    rating: true,
    msTaken: true
});

export const reviewQuerySchema = reviewSchema
    .pick({
        _id: true,
        examId: true,
        sessionId: true,
        cardId: true,
        rating: true
    })
    .partial();

export type Rating = z.infer<typeof ratingSchema>;
export type Review = z.infer<typeof reviewSchema>;
export type CreateReviewInput = z.infer<typeof createReviewInputSchema>;
export type ReviewQuery = z.infer<typeof reviewQuerySchema>;
