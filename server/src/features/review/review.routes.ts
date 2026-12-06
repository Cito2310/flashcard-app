// No verificado por humano
import { Router } from "express";
import { validate } from "../../middlewares/validate.js";
import { validateJWT } from "../../middlewares/validateJWT.js";
import { createReviewInputSchema, getReviewsQuerySchema } from "../../../../shared/flashcard/review.schema.js";
import { createReview, getReviews } from "./review.controller.js";

export const reviewRoutes = Router();

reviewRoutes.use(validateJWT);

reviewRoutes.get("/", validate({ query: getReviewsQuerySchema }), getReviews);

reviewRoutes.post("/", validate({ body: createReviewInputSchema }), createReview);
