// No verificado por humano
export const DAY_MS = 24 * 60 * 60 * 1000;

export const getStartOfToday = (): Date => {
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    return today;
};

export const addDays = (date: Date, days: number): Date => new Date(date.getTime() + days * DAY_MS);
