// No verificado por humano
import { Types } from "mongoose";

type IdToObjectId<V> = V extends string[] ? Types.ObjectId[] : V extends string ? Types.ObjectId : V;

export type ToMongo<T, K extends keyof T = never> = Omit<T, "_id" | K> & { [P in K]: IdToObjectId<T[P]> };
