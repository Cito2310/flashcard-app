// No verificado por humano
import { z } from "zod";

export const nameSchema = z.string().trim().min(2).max(50);

export const objectIdSchema = z.string().regex(/^[0-9a-f]{24}$/i, { error: "Invalid id" });

export const versionSchema = z.number().int().nonnegative();

export const idParamsSchema = z.object({
    id: objectIdSchema
});
