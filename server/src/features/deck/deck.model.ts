// No verificado por humano
import { Schema, model } from "mongoose";
import { Deck } from "../../../../shared/flashcard/deck.schema.js";
import { ToMongo } from "../../types/toMongo.js";

export type DeckMongo = ToMongo<Deck>;

const deckSchema = new Schema<DeckMongo>(
    {
        name: { type: String, required: true, trim: true },
        subject: { type: String, required: true, trim: true },
        unit: { type: String, required: true, trim: true }
    },
    { timestamps: true, optimisticConcurrency: true }
);

export const DeckModel = model<DeckMongo>("Deck", deckSchema);
