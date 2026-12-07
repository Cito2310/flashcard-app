import { Request, Response } from "express";
import { CardQuery, CreateCardInput, UpdateCardInput } from "../../../../shared/flashcard/card.schema.js";
import { CardModel } from "./card.model.js";
import { ExamProgressModel } from "../examProgress/examProgress.model.js";
import { ReviewModel } from "../review/review.model.js";
import { assertDecksExist } from "../deck/helpers/assertDecksExist.js";
import { createProgressForCard } from "../examProgress/helpers/createProgressForCard.js";
import { syncCardProgress } from "../examProgress/helpers/syncCardProgress.js";
import { HttpError } from "../../middlewares/errorHandler.js";

export const getCards = async (req: Request, res: Response) => {
    const cards = await CardModel.find(req.query as CardQuery);
    res.status(200).json(cards);
};

export const createCard = async (req: Request, res: Response) => {
    const body = req.body as CreateCardInput;

    await assertDecksExist([body.deckId]);

    const card = await CardModel.create(body);

    await createProgressForCard(card._id, card.deckId);

    res.status(201).json(card);
};

export const updateCard = async (req: Request<{ id: string }>, res: Response) => {
    const body = req.body as UpdateCardInput;

    if (body.deckId) await assertDecksExist([body.deckId]);

    const card = await CardModel.findById(req.params.id);
    if (!card) throw new HttpError(404, "Card not found");

    const previousDeckId = card.deckId;

    card.set(body);
    await card.save();

    if (!previousDeckId.equals(card.deckId)) await syncCardProgress(card._id, card.deckId);

    res.status(200).json(card);
};

export const deleteCard = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;

    const card = await CardModel.findByIdAndDelete(id);
    if (!card) throw new HttpError(404, "Card not found");

    await ExamProgressModel.deleteMany({ cardId: id });
    await ReviewModel.deleteMany({ cardId: id });

    res.status(200).json(card);
};
