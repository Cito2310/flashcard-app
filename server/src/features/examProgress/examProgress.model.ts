import { Schema, Types, model } from "mongoose";
import { ExamProgress } from "../../../../shared/flashcard/examProgress.schema.js";

export type ExamProgressMongo = Omit<ExamProgress, "_id" | "createdAt" | "updatedAt" | "examId" | "cardId"> & {
    examId: Types.ObjectId;
    cardId: Types.ObjectId;
};

const examProgressSchema = new Schema<ExamProgressMongo>(
    {
        examId: { type: Schema.Types.ObjectId, ref: "Exam", required: true },
        cardId: { type: Schema.Types.ObjectId, ref: "Card", required: true, index: true },
        introducedSession: { type: Number, min: 1 },
        step: { type: Number, required: true, min: 0, default: 0 },
        dueSession: { type: Number, required: true, min: 0, default: 0 },
        timesSeen: { type: Number, required: true, min: 0, default: 0 },
        lapses: { type: Number, required: true, min: 0, default: 0 },
        weak: { type: Boolean, required: true, default: false }
    },
    {
        timestamps: true,
        toJSON: { versionKey: false }
    }
);

examProgressSchema.index({ examId: 1, cardId: 1 }, { unique: true });

export const ExamProgressModel = model<ExamProgressMongo>("ExamProgress", examProgressSchema);
