import mongoose from "mongoose";

// Stores a full snapshot of the recipe, not just a reference — this way
// AI-generated recipes (which don't exist in the curated Recipe collection)
// can be saved just as easily as catalog ones.
const savedRecipeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    recipeId: { type: String, required: true }, // Mongo _id string OR "ai-xxx" slug
    recipe: { type: mongoose.Schema.Types.Mixed, required: true }, // full recipe snapshot
  },
  { timestamps: true }
);

savedRecipeSchema.index({ user: 1, recipeId: 1 }, { unique: true });

export default mongoose.model("SavedRecipe", savedRecipeSchema);
