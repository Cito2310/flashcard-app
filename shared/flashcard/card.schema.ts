// No verificado por humano
import { z } from "zod";
import { auditableSchema } from "../common/auditable.schema.js";
import { objectIdSchema, versionSchema } from "../common/common.schema.js";

export const CARD_TYPES = ["basic", "demonstration", "exercise"] as const;

export const cardTypeSchema = z.enum(CARD_TYPES);

export const tagSchema = z.string().trim().toLowerCase().min(1).max(30);

export const cardSchema = z
    .object({
        _id: objectIdSchema,
        deckId: objectIdSchema,
        front: z.string().trim().min(1).max(5000),
        back: z.string().trim().min(1).max(5000),
        type: cardTypeSchema,
        tags: z.array(tagSchema).max(20),
        imageUrl: z.url().optional(),
        latex: z.string().trim().max(5000).optional()
    })
    .extend(auditableSchema.shape);

export const cardInputSchema = cardSchema
    .pick({
        deckId: true,
        front: true,
        back: true,
        imageUrl: true,
        latex: true
    })
    .extend({
        type: cardTypeSchema.default("basic"),
        tags: z.array(tagSchema).max(20).default([])
    });

export const cardUpdateSchema = cardInputSchema.extend({
    type: cardTypeSchema,
    tags: z.array(tagSchema).max(20),
    __v: versionSchema
});

export const getCardsQuerySchema = z
    .object({
        deckId: objectIdSchema,
        type: cardTypeSchema,
        tag: tagSchema
    })
    .partial();

export type CardType = z.infer<typeof cardTypeSchema>;
export type Card = z.infer<typeof cardSchema>;
export type CardApi = Card & { __v: number };
export type CardInput = z.infer<typeof cardInputSchema>;
export type CardUpdate = z.infer<typeof cardUpdateSchema>;
export type GetCardsQuery = z.infer<typeof getCardsQuerySchema>;
