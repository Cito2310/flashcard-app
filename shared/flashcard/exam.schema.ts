// No verificado por humano
import { z } from "zod";
import { auditableSchema } from "../common/auditable.schema.js";
import { nameSchema, objectIdSchema, versionSchema } from "../common/common.schema.js";
import { getStartOfToday } from "../common/date.js";

export const EXAM_STATUSES = ["active", "completed"] as const;

export const DEFAULT_NEW_CARDS_PER_SESSION = 10;

export const examStatusSchema = z.enum(EXAM_STATUSES);

export const examSchema = z
    .object({
        _id: objectIdSchema,
        name: nameSchema,
        examDate: z.coerce.date(),
        startDate: z.coerce.date(),
        minutesPerDay: z.number().int().positive().optional(),
        status: examStatusSchema,
        decks: z.array(objectIdSchema),
        newCardsPerSession: z.number().int().min(1).max(100)
    })
    .extend(auditableSchema.shape);

const isNotPastDate = (date: Date): boolean => date >= getStartOfToday();

const examDateSchema = z.coerce.date().refine(isNotPastDate, { error: "Exam date cannot be in the past" });

export const examInputSchema = examSchema
    .pick({
        name: true,
        minutesPerDay: true,
        decks: true
    })
    .extend({
        examDate: examDateSchema,
        status: examStatusSchema.default("active"),
        newCardsPerSession: examSchema.shape.newCardsPerSession.default(DEFAULT_NEW_CARDS_PER_SESSION)
    });

export const examUpdateSchema = examInputSchema.extend({
    examDate: z.coerce.date(),
    status: examStatusSchema,
    newCardsPerSession: examSchema.shape.newCardsPerSession,
    __v: versionSchema
});

export type ExamStatus = z.infer<typeof examStatusSchema>;
export type Exam = z.infer<typeof examSchema>;
export type ExamApi = Exam & { __v: number };
export type ExamInput = z.infer<typeof examInputSchema>;
export type ExamUpdate = z.infer<typeof examUpdateSchema>;
