import { Schema, Types, model } from "mongoose";
import { Session } from "../../../../shared/flashcard/session.schema.js";

export type SessionMongo = Omit<Session, "_id" | "createdAt" | "updatedAt" | "examId"> & { examId: Types.ObjectId };

const sessionSchema = new Schema<SessionMongo>(
    {
        examId: { type: Schema.Types.ObjectId, ref: "Exam", required: true },
        index: { type: Number, required: true, min: 1 },
        startedAt: { type: Date, required: true },
        finishedAt: { type: Date, default: null },
        cardsReviewed: { type: Number, required: true, min: 0, default: 0 }
    },
    {
        timestamps: true,
        toJSON: { versionKey: false }
    }
);

sessionSchema.index({ examId: 1, index: 1 }, { unique: true });

export const SessionModel = model<SessionMongo>("Session", sessionSchema);
