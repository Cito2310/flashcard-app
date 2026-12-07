import { Schema, model } from "mongoose";
import { DECK_TYPES, Deck } from "../../../../shared/flashcard/deck.schema.js";

export type DeckMongo = Omit<Deck, "_id" | "createdAt" | "updatedAt">;

const deckSchema = new Schema<DeckMongo>(
    {
        subject: { type: String, required: true, trim: true },
        unit: { type: String, required: true, trim: true },
        type: { type: String, enum: DECK_TYPES, required: true }
    },
    {
        timestamps: true,
        toJSON: { versionKey: false }
    }
);

export const DeckModel = model<DeckMongo>("Deck", deckSchema);
