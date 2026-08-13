import Recipe from "../models/Recipe.js";
import {
  recommendRecipes,
  personalizedRecommendations,
  suggestSubstitution,
} from "../services/groqService.js";

// POST /api/recipes/match  (works for guests too — personalization only if logged in)
export async function matchRecipes(req, res, next) {
  try {
    const { ingredients } = req.body;
    if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({ message: "Provide a non-empty 'ingredients' array" });
    }

    const result = req.user
      ? await personalizedRecommendations(ingredients, req.user)
      : await recommendRecipes(ingredients);

    res.json(result);
  } catch (err) {
    next(err);
  }
}

// GET /api/recipes/:id — from saved catalog (seeded/curated recipes)
export async function getRecipeById(req, res, next) {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    res.json(recipe);
  } catch (err) {
    next(err);
  }
}

// GET /api/recipes — list/search curated catalog
export async function listRecipes(req, res, next) {
  try {
    const { q } = req.query;
    const filter = q ? { $text: { $search: q } } : {};
    const recipes = await Recipe.find(filter).limit(50);
    res.json(recipes);
  } catch (err) {
    next(err);
  }
}

// POST /api/recipes/:id/substitute  { missingIngredient }
export async function substitute(req, res, next) {
  try {
    const { missingIngredient, recipeName } = req.body;
    if (!missingIngredient) {
      return res.status(400).json({ message: "'missingIngredient' is required" });
    }
    const result = await suggestSubstitution(missingIngredient, recipeName || "this recipe");
    res.json(result);
  } catch (err) {
    next(err);
  }
}
