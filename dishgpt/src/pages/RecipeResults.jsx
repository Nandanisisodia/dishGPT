import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { fetchRecipes, matchRecipesAI } from "../services/api";
import { rankByMatch } from "../utils/recipeMatching";
import { adaptAIRecipes } from "../utils/aiRecipeAdapter";
import { mockRecipes } from "../data/mockData";
import RecipeCard from "../components/RecipeCard";

const loadingLines = [
  "🔍 Reading through your ingredients...",
  "🧠 Matching them against thousands of recipes...",
  "🍳 Ranking dishes by how well they fit...",
  "✨ Almost ready...",
];

const SOURCE_LABEL = {
  ai: null, // no banner — this is the normal, best-case path
  db: "ℹ️ AI not configured yet — showing catalog matches instead",
  mock: "⚠️ Backend not reachable — showing offline demo data",
};

export default function RecipeResults() {
  const { selectedIngredients, selectedIngredientLabels, setAiResults } = useApp();
  const [searchParams] = useSearchParams();
  const isSurprise = searchParams.get("surprise") === "true";
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [lineIndex, setLineIndex] = useState(0);
  const [results, setResults] = useState([]);
  const [source, setSource] = useState("ai");

  const effectiveIds =
    isSurprise && selectedIngredients.length === 0
      ? ["potato", "onion", "tomato"]
      : selectedIngredients;

  const effectiveLabels =
    isSurprise && selectedIngredients.length === 0
      ? ["Potato", "Onion", "Tomato"]
      : selectedIngredientLabels;

  useEffect(() => {
    if (effectiveIds.length === 0) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setLineIndex(0);

    const lineTimer = setInterval(() => {
      setLineIndex((i) => Math.min(i + 1, loadingLines.length - 1));
    }, 500);

    async function load() {
      // 1. Try real AI recommendations (Groq)
      try {
        const data = await matchRecipesAI(effectiveLabels);
        if (cancelled) return;
        const adapted = adaptAIRecipes(data.recipes || []).sort(
          (a, b) => b.matchPct - a.matchPct
        );
        setResults(adapted);
        setAiResults(adapted);
        setSource("ai");
        return;
      } catch (err) {
        console.warn("AI matching unavailable, falling back:", err.message);
      }

      // 2. Fall back to the curated MongoDB catalog with client-side matching
      try {
        const recipes = await fetchRecipes();
        if (cancelled) return;
        setResults(rankByMatch(recipes, effectiveLabels));
        setSource("db");
        return;
      } catch (err) {
        console.warn("Backend unreachable, falling back to mock data:", err.message);
      }

      // 3. Last resort: fully offline mock data
      if (cancelled) return;
      setResults(rankByMatch(mockRecipes, effectiveLabels));
      setSource("mock");
    }

    const minDelay = new Promise((resolve) => setTimeout(resolve, 1400));
    Promise.all([load(), minDelay]).finally(() => {
      if (!cancelled) setLoading(false);
      clearInterval(lineTimer);
    });

    return () => {
      cancelled = true;
      clearInterval(lineTimer);
    };
  }, [effectiveIds.join(",")]);

  if (effectiveIds.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <p className="text-5xl mb-4">🥕</p>
        <h1 className="font-display text-2xl font-semibold text-forest">
          No ingredients selected yet
        </h1>
        <p className="text-ink/55 mt-2">Add a few ingredients so the AI has something to work with.</p>
        <button onClick={() => navigate("/add-ingredients")} className="btn-primary mt-6">
          Add Ingredients
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-32 text-center">
        <div className="w-14 h-14 border-4 border-forest/15 border-t-forest rounded-full animate-spin mx-auto mb-8" />
        <p className="font-body text-lg text-forest font-medium transition-opacity duration-300">
          {loadingLines[lineIndex]}
        </p>
      </div>
    );
  }

  const fewIngredientsMode = effectiveIds.length <= 2;
  const banner = SOURCE_LABEL[source];

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      {banner && (
        <div className="mb-8 text-xs font-mono bg-clay/10 text-clay-dark px-4 py-2 rounded-chip inline-block">
          {banner}
        </div>
      )}

      {isSurprise && (
        <div className="text-center mb-10">
          <p className="text-sm text-clay-dark font-mono uppercase tracking-widest">Tonight you're making...</p>
          <h1 className="font-display text-3xl font-semibold text-forest mt-2">
            {results[0]?.emoji} {results[0]?.name}
          </h1>
          <p className="text-ink/50 mt-1 italic">✨ Because apparently your potatoes had plans.</p>
        </div>
      )}

      {!isSurprise && (
        <div className="mb-10">
          <h1 className="font-display text-3xl font-semibold text-forest">
            {fewIngredientsMode ? `We found ${results.length} possibilities!` : "Recipes for you"}
          </h1>
          <p className="text-ink/55 mt-1">
            Based on {effectiveIds.length} ingredient{effectiveIds.length > 1 ? "s" : ""} in your kitchen.
          </p>
          {fewIngredientsMode && (
            <button
              onClick={() => navigate("/add-ingredients")}
              className="mt-3 text-sm text-clay-dark font-semibold hover:underline"
            >
              Need 1–2 extra ingredients? Show me recipes with minimal shopping →
            </button>
          )}
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-6">
        {results.map((r) => (
          <RecipeCard key={r.id} recipe={r} />
        ))}
      </div>
    </div>
  );
}
