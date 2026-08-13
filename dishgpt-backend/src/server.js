import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

import authRoutes from "./routes/authRoutes.js";
import recipeRoutes from "./routes/recipeRoutes.js";
import pantryRoutes from "./routes/pantryRoutes.js";
import savedRecipeRoutes from "./routes/savedRecipeRoutes.js";
import shoppingListRoutes from "./routes/shoppingListRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN?.split(",") || "*",
  })
);
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({ message: "DishGPT API is running 🍳" });
});

app.use("/api/auth", authRoutes);
app.use("/api/recipes", recipeRoutes);
app.use("/api/pantry", pantryRoutes);
app.use("/api/saved-recipes", savedRecipeRoutes);
app.use("/api/shopping-list", shoppingListRoutes);
app.use("/api/profile", profileRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 DishGPT API listening on port ${PORT}`);
  });
});
