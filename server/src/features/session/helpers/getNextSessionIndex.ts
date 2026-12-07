import { SessionModel } from "../session.model.js";

export const getNextSessionIndex = async (examId: string): Promise<number> => {
    const lastSession = await SessionModel.findOne({ examId }).sort({ index: -1 }).select("index");
    return (lastSession?.index ?? 0) + 1;
};
