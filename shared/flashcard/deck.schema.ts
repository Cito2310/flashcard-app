import { z } from "zod";
import { auditableSchema } from "../common/auditable.schema.js";
import { objectIdSchema } from "../common/common.schema.js";

export const DECK_TYPES = ["theory", "practice"] as const;

export const deckTypeSchema = z.enum(DECK_TYPES);

export const deckSchema = z
    .object({
        _id: objectIdSchema,
        subject: z.string().trim().min(1).max(100),
        unit: z.string().trim().min(1).max(100),
        type: deckTypeSchema
    })
    .extend(auditableSchema.shape);

export const createDeckInputSchema = deckSchema.pick({
    subject: true,
    unit: true,
    type: true
});

export const updateDeckInputSchema = createDeckInputSchema.partial();

export const deckQuerySchema = deckSchema
    .pick({
        _id: true,
        subject: true,
        unit: true,
        type: true
    })
    .partial();

export type DeckType = z.infer<typeof deckTypeSchema>;
export type Deck = z.infer<typeof deckSchema>;
export type CreateDeckInput = z.infer<typeof createDeckInputSchema>;
export type UpdateDeckInput = z.infer<typeof updateDeckInputSchema>;
export type DeckQuery = z.infer<typeof deckQuerySchema>;
