import { Request, Response } from "express";
import { CardQuery, CreateCardInput, UpdateCardInput } from "../../../../shared/flashcard/card.schema.js";
import { CardModel } from "./card.model.js";
import { assertDecksExist } from "../deck/helpers/assertDecksExist.js";
import { HttpError } from "../../middlewares/errorHandler.js";

export const getCards = async (req: Request, res: Response) => {
    const cards = await CardModel.find(req.query as CardQuery);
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

    res.status(200).json(card);
};
