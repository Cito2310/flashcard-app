// No verificado por humano
import { HydratedDocument } from "mongoose";
import { CardMongo } from "../card/card.model.js";
import { ExamProgressMongo } from "./examProgress.model.js";
import { getNewCardsQuota } from "./getNewCardsQuota.js";
import { getStartOfToday } from "../../../../shared/common/date.js";

type CardDoc = HydratedDocument<CardMongo>;
type ProgressDoc = HydratedDocument<ExamProgressMongo>;

interface SessionParams {
    cards: CardDoc[];
    progresses: ProgressDoc[];
    examDate: Date;
    now: Date;
}

const isDue = (progress: ProgressDoc | undefined, now: Date): progress is ProgressDoc =>
    !!progress?.introduced && !!progress.dueDate && progress.dueDate <= now;

export const buildExamSession = ({ cards, progresses, examDate, now }: SessionParams) => {
    const today = getStartOfToday();
    const progressByCard = new Map(progresses.map((progress) => [progress.cardId.toString(), progress]));
    const withProgress = cards.map((card) => ({ card, progress: progressByCard.get(card.id) }));

    const dueCards = withProgress
        .filter(({ progress }) => isDue(progress, now))
        .sort((a, b) => (a.progress?.dueDate?.getTime() ?? 0) - (b.progress?.dueDate?.getTime() ?? 0));

    const unseenCards = withProgress.filter(({ progress }) => !progress?.introduced);
    const introducedToday = withProgress.filter(
        ({ progress }) => progress?.introduced && progress.introduced >= today
    ).length;

    const quota = getNewCardsQuota({ unseen: unseenCards.length, introducedToday, examDate, today });
    const newCards = unseenCards.slice(0, quota).map(({ card }) => ({ card, progress: null }));

    return [...dueCards, ...newCards];
};
