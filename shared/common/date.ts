// No verificado por humano
export const getStartOfToday = (): Date => {
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    return today;
};
