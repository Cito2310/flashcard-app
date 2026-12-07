import { Router } from "express";
import { validate } from "../../middlewares/validate.js";
import { validateJWT } from "../../middlewares/validateJWT.js";
import { createReviewInputSchema, reviewQuerySchema } from "../../../../shared/flashcard/review.schema.js";
import { createReview, getReviews } from "./review.controller.js";

export const reviewRoutes = Router();

reviewRoutes.use(validateJWT);

reviewRoutes.get("/", validate({ query: reviewQuerySchema }), getReviews);

reviewRoutes.post("/", validate({ body: createReviewInputSchema }), createReview);
