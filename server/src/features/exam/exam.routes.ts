import { Router } from "express";
import { validate } from "../../middlewares/validate.js";
import { validateJWT } from "../../middlewares/validateJWT.js";
import { examInputSchema, examUpdateSchema } from "../../../../shared/flashcard/exam.schema.js";
import { idParamsSchema } from "../../../../shared/common/common.schema.js";
import { createExam, deleteExam, getExam, getExams, updateExam } from "./exam.controller.js";
import { getExamProgress } from "../examProgress/examProgress.controller.js";

export const examRoutes = Router();

examRoutes.get("/", validateJWT, getExams);

examRoutes.get("/:id", validateJWT, validate({ params: idParamsSchema }), getExam);

examRoutes.get("/:id/progress", validateJWT, validate({ params: idParamsSchema }), getExamProgress);

examRoutes.post("/", validateJWT, validate({ body: examInputSchema }), createExam);

examRoutes.put("/:id", validateJWT, validate({ params: idParamsSchema, body: examUpdateSchema }), updateExam);

examRoutes.delete("/:id", validateJWT, validate({ params: idParamsSchema }), deleteExam);
