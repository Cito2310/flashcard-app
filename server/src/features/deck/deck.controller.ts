import { Request, Response } from "express";
import { CreateDeckInput, DeckQuery, UpdateDeckInput } from "../../../../shared/flashcard/deck.schema.js";
import { DeckModel } from "./deck.model.js";
import { CardModel } from "../card/card.model.js";
import { ExamModel } from "../exam/exam.model.js";
import { ExamProgressModel } from "../examProgress/examProgress.model.js";
import { ReviewModel } from "../review/review.model.js";
import { HttpError } from "../../middlewares/errorHandler.js";

export const getDecks = async (req: Request, res: Response) => {
    const decks = await DeckModel.find(req.query as DeckQuery);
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
    const { id } = req.params;

    const deck = await DeckModel.findByIdAndDelete(id);
    if (!deck) throw new HttpError(404, "Deck not found");

    const cardIds = await CardModel.find({ deckId: id }).distinct("_id");

    await ExamProgressModel.deleteMany({ cardId: { $in: cardIds } });
    await ReviewModel.deleteMany({ cardId: { $in: cardIds } });
    await CardModel.deleteMany({ deckId: id });
    await ExamModel.updateMany({ deckIds: id }, { $pull: { deckIds: id } });

    res.status(200).json(deck);
};
