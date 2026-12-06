import { Request, Response } from "express";
import { CardInput, CardUpdate, GetCardsQuery } from "../../../../shared/flashcard/card.schema.js";
import { CardModel } from "./card.model.js";
import { deleteCardRelations } from "./deleteCardRelations.js";
import { assertDecksExist } from "../deck/assertDecksExist.js";
import { HttpError } from "../../middlewares/errors/HttpError.js";

export const getCards = async (req: Request, res: Response) => {
    const { tag, ...query } = req.query as GetCardsQuery;

    const cards = await CardModel.find({ ...query, ...(tag && { tags: tag }) }).sort({ createdAt: 1 });

    res.status(200).json(cards);
};

export const createCard = async (req: Request, res: Response) => {
    const bodyCard = req.body as CardInput;

    await assertDecksExist([bodyCard.deckId]);

    const newCard = await CardModel.create(bodyCard);

    res.status(201).json(newCard);
};

export const updateCard = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const { __v, ...bodyCard } = req.body as CardUpdate;

    const card = await CardModel.findById(id);
    if (!card) throw new HttpError(404, "Card not found");

    if (__v !== card.__v) throw new HttpError(409, "Card was modified by someone else");

    await assertDecksExist([bodyCard.deckId]);

    card.overwrite(bodyCard);
    await card.save();

    res.status(200).json(card);
};

export const deleteCard = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;

    const card = await CardModel.findByIdAndDelete(id);
    if (!card) throw new HttpError(404, "Card not found");

    await deleteCardRelations([card._id]);

    res.status(204).send();
};
