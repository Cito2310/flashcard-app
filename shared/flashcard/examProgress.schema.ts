import { z } from "zod";
import { auditableSchema } from "../common/auditable.schema.js";
import { objectIdSchema } from "../common/common.schema.js";

export const examProgressSchema = z
    .object({
        _id: objectIdSchema,
        examId: objectIdSchema,
        cardId: objectIdSchema,
        introducedSession: z.number().int().min(1).optional(),
        step: z.number().int().min(0),
        dueSession: z.number().int().min(0),
        timesSeen: z.number().int().min(0),
        lapses: z.number().int().min(0),
        weak: z.boolean()
    })
    .extend(auditableSchema.shape);

export const updateExamProgressInputSchema = examProgressSchema
    .pick({
        introducedSession: true,
        step: true,
        dueSession: true,
        timesSeen: true,
        lapses: true,
        weak: true
    })
    .partial();

export const examProgressQuerySchema = examProgressSchema
    .pick({
        _id: true,
        examId: true,
        cardId: true
    })
    .extend({
        weak: z.stringbool()
    })
    .partial();

export type ExamProgress = z.infer<typeof examProgressSchema>;
export type UpdateExamProgressInput = z.infer<typeof updateExamProgressInputSchema>;
export type ExamProgressQuery = z.infer<typeof examProgressQuerySchema>;
