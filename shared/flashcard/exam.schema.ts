import { z } from "zod";
import { auditableSchema } from "../common/auditable.schema.js";
import { objectIdSchema } from "../common/common.schema.js";

export const EXAM_STATUS = ["active", "finished"] as const;

export const examStatusSchema = z.enum(EXAM_STATUS);

export const examSchema = z
    .object({
        _id: objectIdSchema,
        name: z.string().trim().min(1).max(100),
        deckIds: z
            .array(objectIdSchema)
            .min(1)
            .transform((ids) => [...new Set(ids.map((id) => id.toLowerCase()))]),
        examDate: z.coerce.date(),
        status: examStatusSchema
    })
    .extend(auditableSchema.shape);

export const createExamInputSchema = examSchema.pick({
    name: true,
    deckIds: true,
    examDate: true
});

export const updateExamInputSchema = createExamInputSchema
    .extend({
        status: examStatusSchema
    })
    .partial();

export const examQuerySchema = examSchema
    .pick({
        _id: true,
        status: true
    })
    .partial();

export type ExamStatus = z.infer<typeof examStatusSchema>;
export type Exam = z.infer<typeof examSchema>;
export type CreateExamInput = z.infer<typeof createExamInputSchema>;
export type UpdateExamInput = z.infer<typeof updateExamInputSchema>;
export type ExamQuery = z.infer<typeof examQuerySchema>;
