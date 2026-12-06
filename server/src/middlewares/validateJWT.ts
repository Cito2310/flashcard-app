// No verificado por humano
import jwt from "jsonwebtoken";
import { NextFunction, Request, Response } from "express";
import { env } from "../config/env.js";
import { HttpError } from "./errors/HttpError.js";
import { UserModel } from "../features/auth/auth.model.js";

interface TokenPayload {
    id: string;
}

const verifyToken = (token: string): TokenPayload => {
    try {
        return jwt.verify(token, env.secretOrPrivateKey) as TokenPayload;
    } catch {
        throw new HttpError(401, "Invalid token");
    }
};

export const validateJWT = async (req: Request, _res: Response, next: NextFunction) => {
    const token = req.header("token");
    if (!token) throw new HttpError(401, "Token needed");

    const { id } = verifyToken(token);

    const user = await UserModel.findById(id);
    if (!user) throw new HttpError(401, "Invalid token");

    req.user = user;
    next();
};
