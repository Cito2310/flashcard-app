// No verificado por humano
import { Request, Response } from "express";
import { CreateCardInput, GetCardsQuery, UpdateCardInput } from "../../../../shared/flashcard/card.schema.js";
import { CardModel } from "./card.model.js";
import { deleteCardRelations } from "./deleteCardRelations.js";
import { assertDecksExist } from "../deck/assertDecksExist.js";
import { HttpError } from "../../middlewares/errors/HttpError.js";

export const getCards = async (req: Request, res: Response) => {
    const { tag, ...filter } = req.query as GetCardsQuery;
    const cards = await CardModel.find({ ...filter, ...(tag && { tags: tag }) }).sort({ createdAt: 1 });
    res.status(200).json(cards);
};

export const createCard = async (req: Request, res: Response) => {
    const body = req.body as CreateCardInput;
    await assertDecksExist([body.deckId]);

    const card = await CardModel.create(body);
    res.status(201).json(card);
};

export const updateCard = async (req: Request<{ id: string }>, res: Response) => {
    const body = req.body as UpdateCardInput;
    if (body.deckId) await assertDecksExist([body.deckId]);

    const card = await CardModel.findByIdAndUpdate(req.params.id, body, {
        returnDocument: "after",
        runValidators: true
    });
    if (!card) throw new HttpError(404, "Card not found");

    res.status(200).json(card);
};

export const deleteCard = async (req: Request<{ id: string }>, res: Response) => {
    const card = await CardModel.findByIdAndDelete(req.params.id);
    if (!card) throw new HttpError(404, "Card not found");

    await deleteCardRelations([card._id]);

    res.status(200).json(card);
};
