// No verificado por humano
import { Types } from "mongoose";
import { CardModel } from "../card/card.model.js";

export const getQueueCards = async (queue: Types.ObjectId[]) => {
    const cards = await CardModel.find({ _id: { $in: queue } });
    const cardById = new Map(cards.map((card) => [card.id, card]));
    return queue.flatMap((cardId) => cardById.get(cardId.toString()) ?? []);
};
