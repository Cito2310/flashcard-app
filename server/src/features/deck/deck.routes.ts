import { Router } from "express";
import { validate } from "../../middlewares/validate.js";
import { validateJWT } from "../../middlewares/validateJWT.js";
import { deckInputSchema, deckUpdateSchema, getDecksQuerySchema } from "../../../../shared/flashcard/deck.schema.js";
import { idParamsSchema } from "../../../../shared/common/common.schema.js";
import { createDeck, deleteDeck, getDecks, updateDeck } from "./deck.controller.js";

export const deckRoutes = Router();

deckRoutes.get("/", validateJWT, validate({ query: getDecksQuerySchema }), getDecks);

deckRoutes.post("/", validateJWT, validate({ body: deckInputSchema }), createDeck);

deckRoutes.put("/:id", validateJWT, validate({ params: idParamsSchema, body: deckUpdateSchema }), updateDeck);

deckRoutes.delete("/:id", validateJWT, validate({ params: idParamsSchema }), deleteDeck);
