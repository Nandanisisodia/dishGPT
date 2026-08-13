import express from "express";
import { getSavedRecipes, toggleSavedRecipe } from "../controllers/savedRecipeController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);
router.get("/", getSavedRecipes);
router.post("/", toggleSavedRecipe);

export default router;
