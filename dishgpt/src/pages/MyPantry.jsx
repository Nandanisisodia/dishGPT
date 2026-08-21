import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { allIngredients } from "../data/mockData";
import IngredientChip from "../components/IngredientChip";

export default function MyPantry() {
  const { selectedIngredients, toggleIngredient, customIngredients } = useApp();
  const combinedIngredients = [...allIngredients, ...customIngredients];

  return (
    <div className="max-w-3xl mx-auto px-6 py-14">
      <h1 className="font-display text-3xl font-semibold text-forest">My Pantry</h1>
      <p className="text-ink/55 mt-1">Everything you've told DishGPT you have on hand.</p>

      {selectedIngredients.length === 0 ? (
        <div className="card p-10 text-center mt-10">
          <p className="text-4xl mb-3">🗄️</p>
          <p className="text-ink/60 mb-5">Your pantry is empty right now.</p>
          <Link to="/add-ingredients" className="btn-primary inline-flex">Add Ingredients</Link>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-2 mt-8">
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
          <Link to="/results" className="btn-primary inline-flex mt-8">
            See Matching Recipes →
          </Link>
        </>
      )}
    </div>
  );
}
