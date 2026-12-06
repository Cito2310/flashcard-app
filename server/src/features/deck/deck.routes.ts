// No verificado por humano
import { Router } from "express";
import { validate } from "../../middlewares/validate.js";
import { validateJWT } from "../../middlewares/validateJWT.js";
import { idParamsSchema } from "../../../../shared/common/common.schema.js";
import {
    createDeckInputSchema,
    getDecksQuerySchema,
    updateDeckInputSchema
} from "../../../../shared/flashcard/deck.schema.js";
import { createDeck, deleteDeck, getDecks, updateDeck } from "./deck.controller.js";

export const deckRoutes = Router();

deckRoutes.use(validateJWT);

deckRoutes.get("/", validate({ query: getDecksQuerySchema }), getDecks);

deckRoutes.post("/", validate({ body: createDeckInputSchema }), createDeck);

deckRoutes.patch("/:id", validate({ params: idParamsSchema, body: updateDeckInputSchema }), updateDeck);

deckRoutes.delete("/:id", validate({ params: idParamsSchema }), deleteDeck);
