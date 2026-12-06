import { Schema, model } from "mongoose";
import { DEFAULT_NEW_CARDS_PER_SESSION, EXAM_STATUSES, Exam } from "../../../../shared/flashcard/exam.schema.js";
import { ToMongo } from "../../types/toMongo.js";

export type ExamMongo = ToMongo<Exam, "decks">;

const examSchema = new Schema<ExamMongo>(
    {
        name: { type: String, required: true, trim: true },
        examDate: { type: Date, required: true },
        startDate: { type: Date, required: true },
        minutesPerDay: { type: Number },
        status: { type: String, enum: EXAM_STATUSES, required: true, default: "active" },
        decks: [{ type: Schema.Types.ObjectId, ref: "Deck" }],
        newCardsPerSession: { type: Number, required: true, min: 1, default: DEFAULT_NEW_CARDS_PER_SESSION }
    },
    { timestamps: true, optimisticConcurrency: true }
);

export const ExamModel = model<ExamMongo>("Exam", examSchema);
