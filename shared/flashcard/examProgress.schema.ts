// No verificado por humano
import { z } from "zod";
import { objectIdSchema } from "../common/common.schema.js";

export const EXAM_STEP_SESSIONS = [1, 2, 4] as const;

export const WEAK_LAPSES = 2;

export const examProgressSchema = z.object({
    _id: objectIdSchema,
    examId: objectIdSchema,
    cardId: objectIdSchema,
    introduced: z.coerce.date().nullable().default(null),
    step: z.number().int().min(0).default(0),
    dueSession: z.number().int().min(1).nullable().default(null),
    timesSeen: z.number().int().min(0).default(0),
    lapses: z.number().int().min(0).default(0),
    weak: z.boolean().default(false)
});

export type ExamProgress = z.infer<typeof examProgressSchema>;
