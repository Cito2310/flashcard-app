// No verificado por humano
import { Schema, model } from "mongoose";
import { CARD_TYPES, Card } from "../../../../shared/flashcard/card.schema.js";
import { ToMongo } from "../../types/toMongo.js";

export type CardMongo = ToMongo<Card, "deckId">;

const cardSchema = new Schema<CardMongo>(
    {
        deckId: { type: Schema.Types.ObjectId, ref: "Deck", required: true, index: true },
        front: { type: String, required: true, trim: true },
        back: { type: String, required: true, trim: true },
        type: { type: String, enum: CARD_TYPES, required: true, default: "basic" },
        tags: { type: [String], default: [] },
        imageUrl: { type: String },
        latex: { type: String }
    },
    { timestamps: true, optimisticConcurrency: true }
);

export const CardModel = model<CardMongo>("Card", cardSchema);
