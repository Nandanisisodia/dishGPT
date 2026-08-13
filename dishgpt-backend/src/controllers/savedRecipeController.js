import SavedRecipe from "../models/SavedRecipe.js";

// GET /api/saved-recipes
export async function getSavedRecipes(req, res, next) {
  try {
    const saved = await SavedRecipe.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(saved.map((s) => s.recipe));
  } catch (err) {
    next(err);
  }
}

// POST /api/saved-recipes  { recipeId, recipe }  — toggle save/unsave.
// recipeId can be a Mongo _id (curated recipe) or an "ai-xxx" slug
// (AI-generated recipe) — recipe is the full object either way.
export async function toggleSavedRecipe(req, res, next) {
  try {
    const { recipeId, recipe } = req.body;
    if (!recipeId || !recipe) {
      return res.status(400).json({ message: "'recipeId' and 'recipe' are both required" });
    }

    const existing = await SavedRecipe.findOne({ user: req.user._id, recipeId });

    if (existing) {
      await existing.deleteOne();
      return res.json({ saved: false });
    }

    await SavedRecipe.create({ user: req.user._id, recipeId, recipe });
    res.json({ saved: true });
  } catch (err) {
    next(err);
  }
}
