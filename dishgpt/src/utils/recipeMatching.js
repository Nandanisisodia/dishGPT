// Given a recipe (from the backend) and the ids of ingredients the user has
// selected, work out the match percentage and mark each ingredient as
// have/missing. This runs client-side for now — once GROQ_API_KEY is set on
// the backend, /api/recipes/match does this same job with real AI reasoning
// instead of simple string matching.

export function calculateMatch(recipe, selectedIds) {
  const total = recipe.ingredients.length;
  const haveCount = recipe.ingredients.filter((ing) =>
    selectedIds.some((id) => ing.name.toLowerCase().includes(id.replace(/_/g, " ")))
  ).length;
  return Math.max(20, Math.round((haveCount / total) * 100));
}

export function matchTier(pct) {
  if (pct >= 90) return { color: "green", label: "You already have almost everything needed!" };
  if (pct >= 60) return { color: "yellow", label: "You're missing a couple of ingredients." };
  return { color: "red", label: "You'll need several additional ingredients." };
}

export function attachMatchInfo(recipe, selectedIds) {
  const ingredients = recipe.ingredients.map((ing) => ({
    ...ing,
    have: selectedIds.some((id) => ing.name.toLowerCase().includes(id.replace(/_/g, " "))),
  }));
  return {
    ...recipe,
    id: recipe._id || recipe.id,
    ingredients,
    matchPct: calculateMatch(recipe, selectedIds),
  };
}

export function rankByMatch(recipes, selectedIds) {
  return recipes
    .map((r) => attachMatchInfo(r, selectedIds))
    .sort((a, b) => b.matchPct - a.matchPct);
}
