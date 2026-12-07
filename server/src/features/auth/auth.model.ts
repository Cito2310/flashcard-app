import { Schema, model } from "mongoose";
import { User } from "../../../../shared/auth/auth.schema.js";

export type UserMongo = Omit<User, "_id" | "createdAt" | "updatedAt"> & { passwordHash: string };

const userSchema = new Schema<UserMongo>(
    {
        username: { type: String, required: true, unique: true, trim: true, lowercase: true },
        name: { type: String, required: true, trim: true, lowercase: true },
        passwordHash: { type: String, required: true }
    },
    {
        timestamps: true,
        toJSON: {
            transform: (_doc, { passwordHash: _passwordHash, __v: _v, ...user }) => user
        }
    }
);

export const UserModel = model<UserMongo>("User", userSchema);
