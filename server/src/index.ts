import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import { connectDB } from "./config/connectDB.js";
import { authRoutes } from "./features/auth/auth.routes.js";
import { deckRoutes } from "./features/deck/deck.routes.js";
import { cardRoutes } from "./features/card/card.routes.js";
import { examRoutes } from "./features/exam/exam.routes.js";
import { sessionRoutes } from "./features/session/session.routes.js";
import { examProgressRoutes } from "./features/examProgress/examProgress.routes.js";
import { reviewRoutes } from "./features/review/review.routes.js";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";

const app = express();

app.use(cors({ origin: env.corsOrigin }));
app.use(express.json());

app.get("/", (_req, res) => {
    res.send("OK");
});

app.use("/api/auth", authRoutes);
app.use("/api/decks", deckRoutes);
app.use("/api/cards", cardRoutes);
app.use("/api/exams", examRoutes);
app.use("/api/sessions", sessionRoutes);
app.use("/api/exam-progress", examProgressRoutes);
app.use("/api/reviews", reviewRoutes);

app.use(notFound);
app.use(errorHandler);

const startServer = async (): Promise<void> => {
    await connectDB();
    app.listen(env.port, () => {
        console.log(`Server running at http://localhost:${env.port}`);
    });
};

startServer();
