// No verificado por humano
import { Router } from "express";
import { validate } from "../../middlewares/validate.js";
import { validateJWT } from "../../middlewares/validateJWT.js";
import { idParamsSchema } from "../../../../shared/common/common.schema.js";
import { createExamInputSchema, updateExamInputSchema } from "../../../../shared/flashcard/exam.schema.js";
import { createExam, deleteExam, getExam, getExams, updateExam } from "./exam.controller.js";
import { getExamProgress, getExamSession } from "../examProgress/examProgress.controller.js";

export const examRoutes = Router();

examRoutes.use(validateJWT);

examRoutes.get("/", getExams);

examRoutes.get("/:id", validate({ params: idParamsSchema }), getExam);

examRoutes.get("/:id/progress", validate({ params: idParamsSchema }), getExamProgress);

examRoutes.get("/:id/session", validate({ params: idParamsSchema }), getExamSession);

examRoutes.post("/", validate({ body: createExamInputSchema }), createExam);

examRoutes.patch("/:id", validate({ params: idParamsSchema, body: updateExamInputSchema }), updateExam);

examRoutes.delete("/:id", validate({ params: idParamsSchema }), deleteExam);
