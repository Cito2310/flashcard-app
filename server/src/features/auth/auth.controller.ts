import { Request, Response } from "express";
import { compareSync } from "bcryptjs";
import { LoginInput } from "../../../../shared/auth/auth.schema.js";
import { UserModel } from "./auth.model.js";
import { generatorJWT } from "./helpers/generatorJWT.js";
import { HttpError } from "../../middlewares/errorHandler.js";

export const login = async (req: Request, res: Response) => {
    const { username, password } = req.body as LoginInput;

    const user = await UserModel.findOne({ username });
    if (!user || !compareSync(password, user.passwordHash)) throw new HttpError(400, "Login invalid");

    const token = await generatorJWT({ id: user._id });

    res.status(200).json({ token, user: user.toJSON() });
};

export const me = async (req: Request, res: Response) => {
    res.status(200).json(req.user);
};
