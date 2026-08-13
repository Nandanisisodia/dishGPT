// Groq's recommendRecipes() returns recipes shaped for the AI's convenience
// (no id, no image, no cuisine guarantee). This adapts that response into
// the shape the rest of the app (RecipeCard, RecipeDetail, MatchBadge)
// already expects.

const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
  "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800&q=80",
  "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=80",
  "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80",
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
];

function slugify(name) {
  return (
    name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "recipe"
  );
}

export function adaptAIRecipes(rawRecipes) {
  return rawRecipes.map((r, idx) => ({
    id: `ai-${slugify(r.name)}`,
    name: r.name,
    emoji: r.emoji || "🍽️",
    image: FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length],
    cuisine: r.cuisine || "Indian",
    diet: "Vegetarian",
    difficulty: r.difficulty || "Easy",
    time: r.time || 30,
    servings: r.servings || 2,
    rating: 4.6,
    matchPct: r.matchPercentage ?? 50,
    ingredients: (r.ingredients || []).map((ing) => ({
      name: ing.name,
      amount: ing.amount,
      have: !!ing.have,
    })),
    steps: r.steps || [],
    substitutions: {}, // fetched live via SubstitutionPanel's fetchFn instead
    isAIGenerated: true,
  }));
}
