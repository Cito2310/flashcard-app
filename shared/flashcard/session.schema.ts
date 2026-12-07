import { z } from "zod";
import { auditableSchema } from "../common/auditable.schema.js";
import { objectIdSchema } from "../common/common.schema.js";

export const sessionSchema = z
    .object({
        _id: objectIdSchema,
        examId: objectIdSchema,
        index: z.number().int().min(1),
        startedAt: z.coerce.date(),
        finishedAt: z.coerce.date().nullable(),
        cardsReviewed: z.number().int().min(0)
    })
    .extend(auditableSchema.shape);

export const createSessionInputSchema = sessionSchema
    .pick({
        examId: true
    })
    .transform((input) => ({
        ...input,
        finishedAt: null,
        cardsReviewed: 0
    }));

export const updateSessionInputSchema = sessionSchema
    .pick({
        finishedAt: true,
        cardsReviewed: true
    })
    .partial();

export const sessionQuerySchema = sessionSchema
    .pick({
        _id: true,
        examId: true
    })
    .partial();

export type Session = z.infer<typeof sessionSchema>;
export type CreateSessionInput = z.input<typeof createSessionInputSchema>;
export type CreateSession = z.output<typeof createSessionInputSchema>;
export type UpdateSessionInput = z.infer<typeof updateSessionInputSchema>;
export type SessionQuery = z.infer<typeof sessionQuerySchema>;
