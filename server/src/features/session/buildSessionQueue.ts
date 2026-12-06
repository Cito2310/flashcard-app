// No verificado por humano
import { HydratedDocument, Types } from "mongoose";
import { CardMongo } from "../card/card.model.js";
import { ExamProgressMongo } from "../examProgress/examProgress.model.js";

interface QueueParams {
    cards: HydratedDocument<CardMongo>[];
    progresses: HydratedDocument<ExamProgressMongo>[];
    sessionNumber: number;
    newCardsPerSession: number;
}

export const buildSessionQueue = ({
    cards,
    progresses,
    sessionNumber,
    newCardsPerSession
}: QueueParams): Types.ObjectId[] => {
    const progressByCard = new Map(progresses.map((progress) => [progress.cardId.toString(), progress]));

    const dueCards = cards
        .map((card) => ({ card, dueSession: progressByCard.get(card.id)?.dueSession ?? null }))
        .filter(({ card, dueSession }) => progressByCard.get(card.id)?.introduced && dueSession !== null)
        .filter(({ dueSession }) => (dueSession ?? 0) <= sessionNumber)
        .sort((a, b) => (a.dueSession ?? 0) - (b.dueSession ?? 0))
        .map(({ card }) => card._id);

    const newCards = cards
        .filter((card) => !progressByCard.get(card.id)?.introduced)
        .slice(0, newCardsPerSession)
        .map((card) => card._id);

    return [...dueCards, ...newCards];
};
