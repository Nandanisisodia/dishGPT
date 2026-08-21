import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { allIngredients } from "../data/mockData";
import { useApp } from "../context/AppContext";
import IngredientChip from "../components/IngredientChip";

const popularIds = ["potato", "tomato", "paneer", "rice", "egg", "onion"];

export default function Home() {
  const navigate = useNavigate();
  const { selectedIngredients, toggleIngredient, addCustomIngredient } = useApp();
  const [query, setQuery] = useState("");

  const suggestions =
    query.length > 0
      ? allIngredients.filter((i) => i.label.toLowerCase().includes(query.toLowerCase())).slice(0, 5)
      : [];

  const exactMatchExists = allIngredients.some(
    (i) => i.label.toLowerCase() === query.trim().toLowerCase()
  );

  function handleAddCustom() {
    addCustomIngredient(query);
    setQuery("");
  }

  const handleSurpriseMe = () => {
    navigate("/results?surprise=true");
  };

  return (
    <div>
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-clay-dark bg-clay/10 px-3 py-1.5 rounded-chip mb-6">
            AI-powered · zero food waste
          </span>
          <h1 className="font-display text-5xl md:text-6xl font-semibold text-forest leading-[1.05] tracking-tight">
            What's in your kitchen?
          </h1>
          <p className="mt-5 text-lg text-ink/60 max-w-md">
            Turn your everyday ingredients into delicious meals with AI. No more
            staring into the fridge wondering what to cook.
          </p>

          <div className="mt-8 relative max-w-md">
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
              placeholder="Search or type any ingredient... 🔍"
              className="w-full px-5 py-3.5 rounded-chip border border-ink/10 bg-white font-body text-sm focus:border-forest outline-none shadow-chip"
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
                    <span>➕</span> Add "{query.trim()}"
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-2 max-w-md">
            {popularIds.map((id) => {
              const ing = allIngredients.find((i) => i.id === id);
              if (!ing) return null;
              return (
                <IngredientChip
                  key={id}
                  emoji={ing.emoji}
                  label={ing.label}
                  selected={selectedIngredients.includes(id)}
                  onClick={() => toggleIngredient(id)}
                />
              );
            })}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              onClick={() => navigate("/add-ingredients")}
              className="btn-primary"
            >
              ✨ Generate My Recipes
            </button>
            <button onClick={handleSurpriseMe} className="btn-secondary">
              🎲 Surprise Me
            </button>
          </div>
        </div>

        <div className="relative hidden md:block">
          <div className="absolute -inset-8 bg-sage-light rounded-[3rem] -z-10 rotate-3" />
          <img
            src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900&q=80"
            alt="Fresh ingredients ready to cook"
            className="rounded-card shadow-soft w-full h-[480px] object-cover"
          />
          <div className="absolute -bottom-6 -left-6 card p-4 flex items-center gap-3">
            <span className="text-2xl">🕐</span>
            <div>
              <p className="text-xs text-ink/50 font-mono">Avg. cook time</p>
              <p className="font-display font-semibold text-forest">25–30 mins</p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS - simple, no clutter */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { emoji: "🥕", title: "Add ingredients", desc: "What's sitting in your kitchen right now." },
            { emoji: "🤖", title: "AI analyzes", desc: "Matches what you have against real recipes." },
            { emoji: "🍽️", title: "Pick a dish", desc: "Sorted by how well it matches your pantry." },
            { emoji: "📖", title: "Cook it", desc: "Full recipe, substitutions, and steps." },
          ].map((step) => (
            <div key={step.title} className="card p-6">
              <span className="text-3xl">{step.emoji}</span>
              <h3 className="font-display font-semibold text-forest mt-3">{step.title}</h3>
              <p className="text-sm text-ink/55 mt-1">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
