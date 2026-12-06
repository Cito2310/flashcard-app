// No verificado por humano
import { z } from "zod";
import { auditableSchema } from "../common/auditable.schema.js";
import { nameSchema, objectIdSchema, versionSchema } from "../common/common.schema.js";

export const deckSchema = z
    .object({
        _id: objectIdSchema,
        name: nameSchema,
        subject: nameSchema,
        unit: z.string().trim().min(1).max(100)
    })
    .extend(auditableSchema.shape);

export const deckInputSchema = deckSchema.pick({
    name: true,
    subject: true,
    unit: true
});

export const deckUpdateSchema = deckInputSchema.extend({
    __v: versionSchema
});

export const getDecksQuerySchema = deckSchema
    .pick({
        subject: true,
        unit: true
    })
    .partial();

export type Deck = z.infer<typeof deckSchema>;
export type DeckApi = Deck & { __v: number };
export type DeckInput = z.infer<typeof deckInputSchema>;
export type DeckUpdate = z.infer<typeof deckUpdateSchema>;
export type GetDecksQuery = z.infer<typeof getDecksQuerySchema>;
