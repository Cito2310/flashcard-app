// No verificado por humano
import { SessionModel } from "./session.model.js";
import { HttpError } from "../../middlewares/errors/HttpError.js";

export const findActiveSessionOrFail = async (id: string) => {
    const session = await SessionModel.findById(id);
    if (!session) throw new HttpError(404, "Session not found");

    if (session.status !== "active") throw new HttpError(409, "Session is already finished");

    return session;
};
