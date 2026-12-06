// No verificado por humano
import { HydratedDocument, Types } from "mongoose";
import { SessionMongo } from "./session.model.js";
import { Rating } from "../../../../shared/flashcard/review.schema.js";

export const advanceSessionQueue = (
    session: HydratedDocument<SessionMongo>,
    cardId: Types.ObjectId,
    rating: Rating,
    now: Date
): void => {
    const remaining = session.queue.filter((queuedId) => !queuedId.equals(cardId));
    session.queue = rating === "again" ? [...remaining, cardId] : remaining;

    if (session.queue.length === 0) {
        session.status = "finished";
        session.finishedAt = now;
    }
};
