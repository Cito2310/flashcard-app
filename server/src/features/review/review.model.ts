import { Schema, Types, model } from "mongoose";
import { RATINGS, Review } from "../../../../shared/flashcard/review.schema.js";

export type ReviewMongo = Omit<Review, "_id" | "createdAt" | "updatedAt" | "examId" | "cardId" | "sessionId"> & {
    examId: Types.ObjectId;
    cardId: Types.ObjectId;
    sessionId: Types.ObjectId;
};

const reviewSchema = new Schema<ReviewMongo>(
    {
        examId: { type: Schema.Types.ObjectId, ref: "Exam", required: true, index: true },
        cardId: { type: Schema.Types.ObjectId, ref: "Card", required: true, index: true },
        sessionId: { type: Schema.Types.ObjectId, ref: "Session", required: true, index: true },
        rating: { type: String, enum: RATINGS, required: true },
        reviewAt: { type: Date, required: true },
        msTaken: { type: Number, required: true, min: 0 }
    },
    {
        timestamps: true,
        toJSON: { versionKey: false }
    }
);

export const ReviewModel = model<ReviewMongo>("Review", reviewSchema);
