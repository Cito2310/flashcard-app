import { z } from "zod";

export const auditableSchema = z.object({
    createdAt: z.coerce.date(),
    updatedAt: z.coerce.date()
});

export type Auditable = z.infer<typeof auditableSchema>;
