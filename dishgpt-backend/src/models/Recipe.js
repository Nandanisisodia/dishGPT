import mongoose from "mongoose";

const ingredientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    amount: { type: String, required: true },
  },
  { _id: false }
);

const recipeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    emoji: { type: String, default: "🍽️" },
    image: { type: String },
    cuisine: { type: String, default: "Indian" },
    diet: { type: String, default: "Vegetarian" },
    difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], default: "Easy" },
    time: { type: Number, required: true }, // minutes
    servings: { type: Number, default: 2 },
    rating: { type: Number, default: 4.5 },

    ingredients: { type: [ingredientSchema], required: true },
    steps: { type: [String], required: true },

    // { "Butter": [{ item: "Olive oil", amount: "1 tbsp" }] }
    substitutions: { type: mongoose.Schema.Types.Mixed, default: {} },

    // Populated by an AI ingestion script or manually seeded
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

// Text index so we can do keyword search as a fallback to AI matching
recipeSchema.index({ name: "text", "ingredients.name": "text", tags: "text" });

export default mongoose.model("Recipe", recipeSchema);
