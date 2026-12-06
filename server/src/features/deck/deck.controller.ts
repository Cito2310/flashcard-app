// No verificado por humano
import { Request, Response } from "express";
import { CreateDeckInput, GetDecksQuery, UpdateDeckInput } from "../../../../shared/flashcard/deck.schema.js";
import { DeckModel } from "./deck.model.js";
import { CardModel } from "../card/card.model.js";
import { deleteCardRelations } from "../card/deleteCardRelations.js";
import { ExamModel } from "../exam/exam.model.js";
import { HttpError } from "../../middlewares/errors/HttpError.js";

export const getDecks = async (req: Request, res: Response) => {
    const query = req.query as GetDecksQuery;
    const decks = await DeckModel.find(query).sort({ subject: 1, unit: 1, name: 1 });
    res.status(200).json(decks);
};

export const createDeck = async (req: Request, res: Response) => {
    const deck = await DeckModel.create(req.body as CreateDeckInput);
    res.status(201).json(deck);
};

export const updateDeck = async (req: Request<{ id: string }>, res: Response) => {
    const deck = await DeckModel.findByIdAndUpdate(req.params.id, req.body as UpdateDeckInput, {
        returnDocument: "after",
        runValidators: true
    });
    if (!deck) throw new HttpError(404, "Deck not found");

    res.status(200).json(deck);
};

export const deleteDeck = async (req: Request<{ id: string }>, res: Response) => {
    const deck = await DeckModel.findByIdAndDelete(req.params.id);
    if (!deck) throw new HttpError(404, "Deck not found");

    const cardIds = await CardModel.find({ deckId: deck._id }).distinct("_id");
    await deleteCardRelations(cardIds);
    await CardModel.deleteMany({ deckId: deck._id });
    await ExamModel.updateMany({ decks: deck._id }, { $pull: { decks: deck._id } });

    res.status(200).json(deck);
};
