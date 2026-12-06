// No verificado por humano
import { HydratedDocument } from "mongoose";
import { CardModel } from "../card/card.model.js";
import { ExamMongo } from "../exam/exam.model.js";
import { HttpError } from "../../middlewares/errors/HttpError.js";

export const assertCardInExam = async (cardId: string, exam: HydratedDocument<ExamMongo>): Promise<void> => {
    const card = await CardModel.findById(cardId);
    if (!card) throw new HttpError(404, "Card not found");

    const belongsToExam = exam.decks.some((deckId) => deckId.equals(card.deckId));
    if (!belongsToExam) throw new HttpError(400, "Card does not belong to the exam decks");
};
