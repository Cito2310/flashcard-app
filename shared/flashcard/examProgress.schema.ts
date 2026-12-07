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

export const createExamProgressInputSchema = examProgressSchema
    .pick({
        examId: true,
        cardId: true
    })
    .transform((input) => ({
        ...input,
        step: 0,
        dueSession: 0,
        timesSeen: 0,
        lapses: 0,
        weak: false
    }));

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

export type ExamProgress = z.infer<typeof examProgressSchema>;
export type CreateExamProgressInput = z.input<typeof createExamProgressInputSchema>;
export type CreateExamProgress = z.output<typeof createExamProgressInputSchema>;
export type UpdateExamProgressInput = z.infer<typeof updateExamProgressInputSchema>;
