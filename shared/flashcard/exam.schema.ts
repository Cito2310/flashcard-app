import { z } from "zod";
import { auditableSchema } from "../common/auditable.schema.js";
import { nameSchema, objectIdSchema } from "../common/common.schema.js";
import { getStartOfToday } from "../common/date.js";

export const EXAM_STATUSES = ["active", "completed"] as const;

export const examStatusSchema = z.enum(EXAM_STATUSES);

export const examSchema = z
    .object({
        _id: objectIdSchema,
        name: nameSchema,
        examDate: z.coerce.date(),
        startDate: z.coerce.date(),
        minutesPerDay: z.number().int().positive().optional(),
        status: examStatusSchema,
        decks: z.array(objectIdSchema)
    })
    .extend(auditableSchema.shape);

const isNotPastDate = (date: Date): boolean => date >= getStartOfToday();

const examDateSchema = z.coerce.date().refine(isNotPastDate, { error: "Exam date cannot be in the past" });

export const createExamInputSchema = examSchema
    .pick({
        name: true,
        minutesPerDay: true,
        decks: true
    })
    .extend({
        examDate: examDateSchema,
        status: examStatusSchema.default("active")
    });

export const updateExamInputSchema = examSchema
    .pick({
        name: true,
        minutesPerDay: true,
        status: true,
        decks: true
    })
    .extend({
        examDate: examDateSchema
    })
    .partial();

export type ExamStatus = z.infer<typeof examStatusSchema>;
export type Exam = z.infer<typeof examSchema>;
export type CreateExamInput = z.infer<typeof createExamInputSchema>;
export type UpdateExamInput = z.infer<typeof updateExamInputSchema>;
