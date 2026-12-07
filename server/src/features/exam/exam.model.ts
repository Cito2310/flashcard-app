import { Schema, Types, model } from "mongoose";
import { EXAM_STATUS, Exam } from "../../../../shared/flashcard/exam.schema.js";

export type ExamMongo = Omit<Exam, "_id" | "createdAt" | "updatedAt" | "deckIds"> & { deckIds: Types.ObjectId[] };

const examSchema = new Schema<ExamMongo>(
    {
        name: { type: String, required: true, trim: true },
        deckIds: [{ type: Schema.Types.ObjectId, ref: "Deck" }],
        examDate: { type: Date, required: true },
        status: { type: String, enum: EXAM_STATUS, required: true, default: "active" }
    },
    {
        timestamps: true,
        toJSON: { versionKey: false }
    }
);

export const ExamModel = model<ExamMongo>("Exam", examSchema);
