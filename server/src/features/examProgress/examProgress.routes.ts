import { Router } from "express";
import { validate } from "../../middlewares/validate.js";
import { validateJWT } from "../../middlewares/validateJWT.js";
import { idParamsSchema } from "../../../../shared/common/common.schema.js";
import {
    examProgressQuerySchema,
    updateExamProgressInputSchema
} from "../../../../shared/flashcard/examProgress.schema.js";
import { getExamProgress, updateExamProgress } from "./examProgress.controller.js";

export const examProgressRoutes = Router();

examProgressRoutes.use(validateJWT);

examProgressRoutes.get("/", validate({ query: examProgressQuerySchema }), getExamProgress);

examProgressRoutes.patch(
    "/:id",
    validate({ params: idParamsSchema, body: updateExamProgressInputSchema }),
    updateExamProgress
);
