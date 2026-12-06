// No verificado por humano
import { Schema, model } from "mongoose";
import { RATINGS, Review } from "../../../../shared/flashcard/review.schema.js";
import { ToMongo } from "../../types/toMongo.js";

export type ReviewMongo = ToMongo<Review, "examId" | "sessionId" | "cardId">;

const reviewSchema = new Schema<ReviewMongo>({
    examId: { type: Schema.Types.ObjectId, ref: "Exam", required: true, index: true },
    sessionId: { type: Schema.Types.ObjectId, ref: "Session", required: true, index: true },
    cardId: { type: Schema.Types.ObjectId, ref: "Card", required: true, index: true },
    reviewedAt: { type: Date, required: true, default: Date.now },
    rating: { type: String, enum: RATINGS, required: true },
    responseTimeMs: { type: Number, min: 0 }
});

export const ReviewModel = model<ReviewMongo>("Review", reviewSchema);
