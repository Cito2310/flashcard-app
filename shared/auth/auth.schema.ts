import { z } from "zod";
import { auditableSchema } from "../common/auditable.schema.js";
import { nameSchema, objectIdSchema } from "../common/common.schema.js";

export const usernameSchema = z
    .string()
    .trim()
    .toLowerCase()
    .min(3)
    .max(30)
    .regex(/^[a-z0-9._-]+$/, { error: "Username can only contain letters, numbers, dots, underscores and hyphens" });

export const passwordSchema = z.string().min(8).max(24);

export const userSchema = z
    .object({
        _id: objectIdSchema,
        username: usernameSchema,
        name: nameSchema
    })
    .extend(auditableSchema.shape);

export const registerUserInputSchema = userSchema
    .pick({
        username: true,
        name: true
    })
    .extend({
        password: passwordSchema
    });

export const loginInputSchema = userSchema
    .pick({
        username: true
    })
    .extend({
        password: z.string().min(1)
    });

export type User = z.infer<typeof userSchema>;
export type RegisterUserInput = z.infer<typeof registerUserInputSchema>;
export type LoginInput = z.infer<typeof loginInputSchema>;
