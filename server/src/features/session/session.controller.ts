import { Request, Response } from "express";
import { CreateSession, SessionQuery, UpdateSessionInput } from "../../../../shared/flashcard/session.schema.js";
import { SessionModel } from "./session.model.js";
import { getNextSessionIndex } from "./helpers/getNextSessionIndex.js";
import { assertExamExists } from "../exam/helpers/assertExamExists.js";
import { HttpError } from "../../middlewares/errorHandler.js";

export const getSessions = async (req: Request, res: Response) => {
    const sessions = await SessionModel.find(req.query as SessionQuery).sort({ index: 1 });
    res.status(200).json(sessions);
};

export const createSession = async (req: Request, res: Response) => {
    const body = req.body as CreateSession;

    await assertExamExists(body.examId);

    const index = await getNextSessionIndex(body.examId);

    const session = await SessionModel.create({ ...body, index, startedAt: new Date() });
    res.status(201).json(session);
};

export const updateSession = async (req: Request<{ id: string }>, res: Response) => {
    const session = await SessionModel.findByIdAndUpdate(req.params.id, req.body as UpdateSessionInput, {
        returnDocument: "after",
        runValidators: true
    });
    if (!session) throw new HttpError(404, "Session not found");

    res.status(200).json(session);
};
