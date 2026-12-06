import { Router } from "express";
import { validate } from "../../middlewares/validate.js";
import { validateJWT } from "../../middlewares/validateJWT.js";
import { loginInputSchema } from "../../../../shared/auth/auth.schema.js";
import { login, me } from "./auth.controller.js";

export const authRoutes = Router();

authRoutes.post("/login", validate({ body: loginInputSchema }), login);

authRoutes.get("/me", validateJWT, me);
