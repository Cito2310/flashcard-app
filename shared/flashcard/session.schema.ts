// No verificado por humano
import { z } from "zod";
import { objectIdSchema } from "../common/common.schema.js";

export const SESSION_STATUSES = ["active", "finished"] as const;

export const sessionStatusSchema = z.enum(SESSION_STATUSES);

export const sessionSchema = z.object({
    _id: objectIdSchema,
    examId: objectIdSchema,
    number: z.number().int().min(1),
    status: sessionStatusSchema,
    queue: z.array(objectIdSchema),
    startedAt: z.coerce.date(),
    finishedAt: z.coerce.date().nullable()
});

export const sessionInputSchema = sessionSchema.pick({
    examId: true
});

export const getActiveSessionQuerySchema = sessionSchema.pick({
    examId: true
});

export type SessionStatus = z.infer<typeof sessionStatusSchema>;
export type Session = z.infer<typeof sessionSchema>;
export type SessionApi = Session & { __v: number };
export type SessionInput = z.infer<typeof sessionInputSchema>;
export type GetActiveSessionQuery = z.infer<typeof getActiveSessionQuerySchema>;
