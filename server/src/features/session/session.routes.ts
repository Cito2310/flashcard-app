import { Router } from "express";
import { validate } from "../../middlewares/validate.js";
import { validateJWT } from "../../middlewares/validateJWT.js";
import { idParamsSchema } from "../../../../shared/common/common.schema.js";
import {
    createSessionInputSchema,
    sessionQuerySchema,
    updateSessionInputSchema
} from "../../../../shared/flashcard/session.schema.js";
import { createSession, getSessions, updateSession } from "./session.controller.js";

export const sessionRoutes = Router();

sessionRoutes.use(validateJWT);

sessionRoutes.get("/", validate({ query: sessionQuerySchema }), getSessions);

sessionRoutes.post("/", validate({ body: createSessionInputSchema }), createSession);

sessionRoutes.patch("/:id", validate({ params: idParamsSchema, body: updateSessionInputSchema }), updateSession);
