import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ingredientCategories, allIngredients } from "../data/mockData";
import { useApp } from "../context/AppContext";
import IngredientChip from "../components/IngredientChip";

export default function AddIngredients() {
  const navigate = useNavigate();
  const { selectedIngredients, toggleIngredient, customIngredients, addCustomIngredient } = useApp();
  const [query, setQuery] = useState("");

  const combinedIngredients = [...allIngredients, ...customIngredients];

  const suggestions =
    query.length > 0
      ? allIngredients.filter((i) => i.label.toLowerCase().includes(query.toLowerCase()))
      : [];

  const exactMatchExists = allIngredients.some(
    (i) => i.label.toLowerCase() === query.trim().toLowerCase()
  );

  function handleAddCustom() {
    addCustomIngredient(query);
    setQuery("");
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-14">
      <h1 className="font-display text-4xl font-semibold text-forest text-center">
        What's available in your kitchen?
      </h1>
      <p className="text-center text-ink/55 mt-2">
        Select everything you have — even leftovers count. Don't see it? Type it and add it yourself.
      </p>

      {/* Search */}
      <div className="relative max-w-lg mx-auto mt-8">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && query.trim() && !exactMatchExists) {
              e.preventDefault();
              handleAddCustom();
            }
          }}
          placeholder="🔍 Search or type any ingredient..."
          className="w-full px-5 py-3.5 rounded-chip border border-ink/10 bg-white text-sm focus:border-forest outline-none shadow-chip"
        />
        {query.length > 0 && (
          <div className="absolute top-full mt-2 w-full bg-white rounded-xl shadow-soft border border-ink/5 overflow-hidden z-10">
            {suggestions.map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  toggleIngredient(s.id);
                  setQuery("");
                }}
                className="w-full text-left px-4 py-2.5 hover:bg-cream flex items-center gap-2 text-sm"
              >
                <span>{s.emoji}</span> {s.label}
              </button>
            ))}
            {!exactMatchExists && (
              <button
                onClick={handleAddCustom}
                className="w-full text-left px-4 py-2.5 hover:bg-sage-light flex items-center gap-2 text-sm text-forest font-semibold border-t border-ink/5"
              >
                <span>➕</span> Add "{query.trim()}" as an ingredient
              </button>
            )}
          </div>
        )}
      </div>

      {/* Selected ingredients */}
      {selectedIngredients.length > 0 && (
        <div className="mt-8 card p-5 max-w-3xl mx-auto">
          <p className="text-sm font-semibold text-forest mb-3">
            Your ingredients ({selectedIngredients.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {selectedIngredients.map((id) => {
              const ing = combinedIngredients.find((i) => i.id === id);
              if (!ing) return null;
              return (
                <IngredientChip
                  key={id}
                  emoji={ing.emoji}
                  label={ing.label}
                  selected
                  onRemove={() => toggleIngredient(id)}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Custom ingredients you've added, always available to re-select */}
      {customIngredients.length > 0 && (
        <div className="mt-8 max-w-3xl mx-auto">
          <h2 className="font-display font-semibold text-forest text-lg mb-3">Your custom ingredients</h2>
          <div className="flex flex-wrap gap-2">
            {customIngredients.map((ing) => (
              <IngredientChip
                key={ing.id}
                emoji={ing.emoji}
                label={ing.label}
                selected={selectedIngredients.includes(ing.id)}
                onClick={() => toggleIngredient(ing.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Categories */}
      <div className="mt-12 space-y-8 max-w-3xl mx-auto">
        {ingredientCategories.map((cat) => (
          <div key={cat.name}>
            <h2 className="font-display font-semibold text-forest text-lg mb-3">{cat.name}</h2>
            <div className="flex flex-wrap gap-2">
              {cat.items.map((ing) => (
                <IngredientChip
                  key={ing.id}
                  emoji={ing.emoji}
                  label={ing.label}
                  selected={selectedIngredients.includes(ing.id)}
                  onClick={() => toggleIngredient(ing.id)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center sticky bottom-6">
        <button
          disabled={selectedIngredients.length === 0}
          onClick={() => navigate("/results")}
          className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Generate Recipes ({selectedIngredients.length})
        </button>
      </div>
    </div>
  );
}
