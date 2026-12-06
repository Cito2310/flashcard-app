// No verificado por humano
import mongoose from "mongoose";
import { genSaltSync, hashSync } from "bcryptjs";
import { connectDB } from "../config/connectDB.js";
import { registerUserInputSchema } from "../../../shared/auth/auth.schema.js";
import { UserModel } from "../features/auth/auth.model.js";

const [username, password, name] = process.argv.slice(2);

const seedUser = async (): Promise<void> => {
    const { password: plainPassword, ...user } = registerUserInputSchema.parse({ username, password, name });

    await connectDB();
    await UserModel.create({ ...user, passwordHash: hashSync(plainPassword, genSaltSync()) });
    console.log(`User "${user.username}" created`);
    await mongoose.disconnect();
};

seedUser().catch(async (error) => {
    console.error(error);
    await mongoose.disconnect();
    process.exit(1);
});
