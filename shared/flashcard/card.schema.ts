import { z } from "zod";
import { auditableSchema } from "../common/auditable.schema.js";
import { objectIdSchema } from "../common/common.schema.js";

export const CARD_TYPES = ["basic", "proof", "exercise"] as const;

export const cardTypeSchema = z.enum(CARD_TYPES);

export const cardSchema = z
    .object({
        _id: objectIdSchema,
        deckId: objectIdSchema,
        front: z.string().trim().min(1),
        back: z.string().trim().min(1),
        type: cardTypeSchema
    })
    .extend(auditableSchema.shape);

export const createCardInputSchema = cardSchema.pick({
    deckId: true,
    front: true,
    back: true,
    type: true
});

export const updateCardInputSchema = createCardInputSchema.partial();

export const cardQuerySchema = cardSchema
    .pick({
        _id: true,
        deckId: true,
        type: true
    })
    .partial();

export type CardType = z.infer<typeof cardTypeSchema>;
export type Card = z.infer<typeof cardSchema>;
export type CreateCardInput = z.infer<typeof createCardInputSchema>;
export type UpdateCardInput = z.infer<typeof updateCardInputSchema>;
export type CardQuery = z.infer<typeof cardQuerySchema>;
