import { Router } from "express";
import { validate } from "../../middlewares/validate.js";
import { validateJWT } from "../../middlewares/validateJWT.js";
import { cardInputSchema, cardUpdateSchema, getCardsQuerySchema } from "../../../../shared/flashcard/card.schema.js";
import { idParamsSchema } from "../../../../shared/common/common.schema.js";
import { createCard, deleteCard, getCards, updateCard } from "./card.controller.js";

export const cardRoutes = Router();

cardRoutes.get("/", validateJWT, validate({ query: getCardsQuerySchema }), getCards);

cardRoutes.post("/", validateJWT, validate({ body: cardInputSchema }), createCard);

cardRoutes.put("/:id", validateJWT, validate({ params: idParamsSchema, body: cardUpdateSchema }), updateCard);

cardRoutes.delete("/:id", validateJWT, validate({ params: idParamsSchema }), deleteCard);
