import React from "react";
import { Link } from "react-router-dom";
import MatchBadge from "./MatchBadge";
import { useApp } from "../context/AppContext";

export default function RecipeCard({ recipe }) {
  const { toggleSavedRecipe, isRecipeSaved } = useApp();
  const saved = isRecipeSaved(recipe.id);
  const haveList = recipe.ingredients.filter((i) => i.have);
  const missingList = recipe.ingredients.filter((i) => !i.have);

  return (
    <div className="card overflow-hidden group">
      <div className="relative h-44 overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button
          onClick={() => toggleSavedRecipe(recipe)}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-lg hover:bg-white transition-colors"
          aria-label={saved ? "Unsave recipe" : "Save recipe"}
        >
          {saved ? "❤️" : "🤍"}
        </button>
        <div className="absolute top-3 left-3 bg-white/95 rounded-full p-0.5">
          <MatchBadge percentage={recipe.matchPct ?? 0} size={48} />
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-forest flex items-center gap-2">
          <span aria-hidden="true">{recipe.emoji}</span> {recipe.name}
        </h3>
        <div className="flex items-center gap-3 mt-2 text-sm text-ink/60 font-body">
          <span>🕐 {recipe.time} min</span>
          <span>🔥 {recipe.difficulty}</span>
          <span>🥗 {recipe.diet}</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {haveList.slice(0, 3).map((ing) => (
            <span key={ing.name} className="text-xs font-mono bg-sage-light text-forest px-2 py-1 rounded-full">
              ✅ {ing.name}
            </span>
          ))}
          {missingList.slice(0, 2).map((ing) => (
            <span key={ing.name} className="text-xs font-mono bg-clay/10 text-clay-dark px-2 py-1 rounded-full">
              ⚠️ {ing.name}
            </span>
          ))}
        </div>

        <Link
          to={`/recipe/${recipe.id}`}
          className="mt-4 inline-flex items-center gap-1 text-forest font-semibold text-sm hover:gap-2 transition-all"
        >
          View Recipe →
        </Link>
      </div>
    </div>
  );
}
