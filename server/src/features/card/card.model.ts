import { Schema, Types, model } from "mongoose";
import { CARD_TYPES, Card } from "../../../../shared/flashcard/card.schema.js";

export type CardMongo = Omit<Card, "_id" | "createdAt" | "updatedAt" | "deckId"> & { deckId: Types.ObjectId };

const cardSchema = new Schema<CardMongo>(
    {
        deckId: { type: Schema.Types.ObjectId, ref: "Deck", required: true, index: true },
        front: { type: String, required: true, trim: true },
        back: { type: String, required: true, trim: true },
        type: { type: String, enum: CARD_TYPES, required: true }
    },
    {
        timestamps: true,
        toJSON: { versionKey: false }
    }
);

export const CardModel = model<CardMongo>("Card", cardSchema);
