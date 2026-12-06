// No verificado por humano
import { z } from "zod";
import { objectIdSchema } from "../common/common.schema.js";

export const RATINGS = ["again", "hard", "good", "easy"] as const;

export const ratingSchema = z.enum(RATINGS);

export const reviewSchema = z.object({
    _id: objectIdSchema,
    examId: objectIdSchema,
    sessionId: objectIdSchema,
    cardId: objectIdSchema,
    reviewedAt: z.coerce.date(),
    rating: ratingSchema,
    responseTimeMs: z.number().int().min(0).optional()
});

export const reviewInputSchema = reviewSchema.pick({
    sessionId: true,
    cardId: true,
    rating: true,
    responseTimeMs: true
});

export const getReviewsQuerySchema = reviewSchema
    .pick({
        examId: true,
        sessionId: true,
        cardId: true
    })
    .extend({
        from: z.coerce.date(),
        to: z.coerce.date()
    })
    .partial();

export type Rating = z.infer<typeof ratingSchema>;
export type Review = z.infer<typeof reviewSchema>;
export type ReviewInput = z.infer<typeof reviewInputSchema>;
export type GetReviewsQuery = z.infer<typeof getReviewsQuerySchema>;
