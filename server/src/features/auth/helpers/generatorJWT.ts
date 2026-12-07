import jwt from "jsonwebtoken";
import { env } from "../../../config/env.js";

export const generatorJWT = (payload: { [key: string]: unknown }): Promise<string> =>
    new Promise((resolve, reject) => {
        jwt.sign(payload, env.secretOrPrivateKey, { expiresIn: "20h" }, (err, token) => {
            if (err || !token) {
                reject(new Error("Could not generate the token"));
                return;
            }
            resolve(token);
        });
    });
