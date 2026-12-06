// No verificado por humano
import { Router } from "express";
import { validate } from "../../middlewares/validate.js";
import { validateJWT } from "../../middlewares/validateJWT.js";
import { idParamsSchema } from "../../../../shared/common/common.schema.js";
import {
    createCardInputSchema,
    getCardsQuerySchema,
    updateCardInputSchema
} from "../../../../shared/flashcard/card.schema.js";
import { createCard, deleteCard, getCards, updateCard } from "./card.controller.js";

export const cardRoutes = Router();

cardRoutes.use(validateJWT);

cardRoutes.get("/", validate({ query: getCardsQuerySchema }), getCards);

cardRoutes.post("/", validate({ body: createCardInputSchema }), createCard);

cardRoutes.patch("/:id", validate({ params: idParamsSchema, body: updateCardInputSchema }), updateCard);

cardRoutes.delete("/:id", validate({ params: idParamsSchema }), deleteCard);
