import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";
import RecipeCard from "../components/RecipeCard";

export default function SavedRecipes() {
  const { savedRecipes } = useApp();
  const { isAuthenticated } = useAuth();

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <h1 className="font-display text-3xl font-semibold text-forest">My Recipes</h1>
      <p className="text-ink/55 mt-1">Recipes you've saved for later.</p>

      {!isAuthenticated && (
        <div className="mt-4 text-xs font-mono bg-sage-light text-forest px-4 py-2 rounded-chip inline-block">
          👤 Browsing as guest —{" "}
          <Link to="/login" className="underline font-semibold">
            log in
          </Link>{" "}
          to keep your saved recipes across visits.
        </div>
      )}

      {savedRecipes.length === 0 ? (
        <div className="card p-10 text-center mt-10 max-w-md">
          <p className="text-4xl mb-3">🤍</p>
          <p className="text-ink/60 mb-5">You haven't saved any recipes yet.</p>
          <Link to="/add-ingredients" className="btn-primary inline-flex">Discover Recipes</Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {savedRecipes.map((r) => (
            <RecipeCard key={r.id} recipe={{ ...r, matchPct: r.matchPct ?? 100 }} />
          ))}
        </div>
      )}
    </div>
  );
}
