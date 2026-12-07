import { Router } from "express";
import { validate } from "../../middlewares/validate.js";
import { validateJWT } from "../../middlewares/validateJWT.js";
import { idParamsSchema } from "../../../../shared/common/common.schema.js";
import {
    createExamInputSchema,
    examQuerySchema,
    updateExamInputSchema
} from "../../../../shared/flashcard/exam.schema.js";
import { createExam, deleteExam, getExams, updateExam } from "./exam.controller.js";

export const examRoutes = Router();

examRoutes.use(validateJWT);

examRoutes.get("/", validate({ query: examQuerySchema }), getExams);

examRoutes.post("/", validate({ body: createExamInputSchema }), createExam);

examRoutes.patch("/:id", validate({ params: idParamsSchema, body: updateExamInputSchema }), updateExam);

examRoutes.delete("/:id", validate({ params: idParamsSchema }), deleteExam);
