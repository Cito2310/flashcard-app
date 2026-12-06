// No verificado por humano
import { DAY_MS } from "../../../../shared/common/date.js";

interface QuotaParams {
    unseen: number;
    introducedToday: number;
    examDate: Date;
    today: Date;
}

export const getNewCardsQuota = ({ unseen, introducedToday, examDate, today }: QuotaParams): number => {
    const daysLeft = Math.max(1, Math.ceil((examDate.getTime() - today.getTime()) / DAY_MS));
    const dailyQuota = Math.ceil((unseen + introducedToday) / daysLeft);
    return Math.max(0, dailyQuota - introducedToday);
};
