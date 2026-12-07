import { SessionModel } from "../session.model.js";
import { HttpError } from "../../../middlewares/errorHandler.js";

export const getOpenSession = async (sessionId: string) => {
    const session = await SessionModel.findById(sessionId);
    if (!session) throw new HttpError(404, "Session not found");
    if (session.finishedAt) throw new HttpError(409, "Session is finished");

    return session;
};
