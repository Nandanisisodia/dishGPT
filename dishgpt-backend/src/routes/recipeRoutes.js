import express from "express";
import {
  matchRecipes,
  getRecipeById,
  listRecipes,
  substitute,
} from "../controllers/recipeController.js";
import { optionalAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", listRecipes);
router.post("/match", optionalAuth, matchRecipes);
router.post("/:id/substitute", substitute);
router.get("/:id", getRecipeById);

export default router;
