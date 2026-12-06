import { z } from "zod";
import { auditableSchema } from "../common/auditable.schema.js";
import { nameSchema, objectIdSchema } from "../common/common.schema.js";

export const deckSchema = z
    .object({
        _id: objectIdSchema,
        name: nameSchema,
        subject: nameSchema,
        unit: z.string().trim().min(1).max(100)
    })
    .extend(auditableSchema.shape);

export const createDeckInputSchema = deckSchema.pick({
    name: true,
    subject: true,
    unit: true
});

export const updateDeckInputSchema = createDeckInputSchema.partial();

export const getDecksQuerySchema = deckSchema
    .pick({
        subject: true,
        unit: true
    })
    .partial();

export type Deck = z.infer<typeof deckSchema>;
export type CreateDeckInput = z.infer<typeof createDeckInputSchema>;
export type UpdateDeckInput = z.infer<typeof updateDeckInputSchema>;
export type GetDecksQuery = z.infer<typeof getDecksQuerySchema>;
