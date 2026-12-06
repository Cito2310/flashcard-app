// No verificado por humano
import { Schema, model } from "mongoose";
import { SESSION_STATUSES, Session } from "../../../../shared/flashcard/session.schema.js";
import { ToMongo } from "../../types/toMongo.js";

export type SessionMongo = ToMongo<Session, "examId" | "queue">;

const sessionSchema = new Schema<SessionMongo>(
    {
        examId: { type: Schema.Types.ObjectId, ref: "Exam", required: true },
        number: { type: Number, required: true, min: 1 },
        status: { type: String, enum: SESSION_STATUSES, required: true, default: "active" },
        queue: [{ type: Schema.Types.ObjectId, ref: "Card" }],
        startedAt: { type: Date, required: true, default: Date.now },
        finishedAt: { type: Date, default: null }
    },
    { optimisticConcurrency: true }
);

sessionSchema.index({ examId: 1, number: 1 }, { unique: true });
sessionSchema.index({ examId: 1 }, { unique: true, partialFilterExpression: { status: "active" } });

export const SessionModel = model<SessionMongo>("Session", sessionSchema);
