// No verificado por humano
import { Router } from "express";
import { validate } from "../../middlewares/validate.js";
import { validateJWT } from "../../middlewares/validateJWT.js";
import { getActiveSessionQuerySchema, sessionInputSchema } from "../../../../shared/flashcard/session.schema.js";
import { idParamsSchema } from "../../../../shared/common/common.schema.js";
import { finishSession, getActiveSession, startSession } from "./session.controller.js";

export const sessionRoutes = Router();

sessionRoutes.get("/active", validateJWT, validate({ query: getActiveSessionQuerySchema }), getActiveSession);

sessionRoutes.post("/", validateJWT, validate({ body: sessionInputSchema }), startSession);

sessionRoutes.post("/:id/finish", validateJWT, validate({ params: idParamsSchema }), finishSession);
