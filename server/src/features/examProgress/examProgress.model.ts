// No verificado por humano
import { Schema, model } from "mongoose";
import { ExamProgress } from "../../../../shared/flashcard/examProgress.schema.js";
import { ToMongo } from "../../types/toMongo.js";

export type ExamProgressMongo = ToMongo<ExamProgress, "examId" | "cardId">;

const examProgressSchema = new Schema<ExamProgressMongo>({
    examId: { type: Schema.Types.ObjectId, ref: "Exam", required: true },
    cardId: { type: Schema.Types.ObjectId, ref: "Card", required: true },
    introduced: { type: Date, default: null },
    step: { type: Number, default: 0, min: 0 },
    dueSession: { type: Number, default: null, min: 1 },
    timesSeen: { type: Number, default: 0, min: 0 },
    lapses: { type: Number, default: 0, min: 0 },
    weak: { type: Boolean, default: false }
});

examProgressSchema.index({ examId: 1, cardId: 1 }, { unique: true });

export const ExamProgressModel = model<ExamProgressMongo>("ExamProgress", examProgressSchema);
