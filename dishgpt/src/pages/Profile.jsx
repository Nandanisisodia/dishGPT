import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";

const diets = ["Vegetarian", "Vegan", "High Protein", "Low Calorie"];
const skills = [
  { id: "Beginner", emoji: "🟢" },
  { id: "Intermediate", emoji: "🟡" },
  { id: "Advanced", emoji: "🔴" },
];
const cuisines = [
  { id: "Indian", flag: "🇮🇳" },
  { id: "Italian", flag: "🇮🇹" },
  { id: "Chinese", flag: "🇨🇳" },
  { id: "Mexican", flag: "🇲🇽" },
];

export default function Profile() {
  const { preferences, setPreferences } = useApp();
  const { isAuthenticated } = useAuth();

  const toggleDiet = (d) => {
    setPreferences((p) => ({
      ...p,
      diet: p.diet.includes(d) ? p.diet.filter((x) => x !== d) : [...p.diet, d],
    }));
  };

  const toggleCuisine = (c) => {
    setPreferences((p) => ({
      ...p,
      cuisines: p.cuisines.includes(c) ? p.cuisines.filter((x) => x !== c) : [...p.cuisines, c],
    }));
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-14">
      <h1 className="font-display text-3xl font-semibold text-forest">Profile & Preferences</h1>
      <p className="text-ink/55 mt-1">Personalize how DishGPT recommends recipes to you.</p>

      {!isAuthenticated && (
        <div className="mt-4 text-xs font-mono bg-sage-light text-forest px-4 py-2 rounded-chip inline-block">
          👤 Browsing as guest —{" "}
          <Link to="/login" className="underline font-semibold">
            log in
          </Link>{" "}
          to save these preferences permanently.
        </div>
      )}

      <div className="card p-6 mt-8">
        <h2 className="font-display font-semibold text-forest mb-3">Dietary Preference</h2>
        <div className="space-y-2">
          {diets.map((d) => (
            <label key={d} className="flex items-center gap-3 cursor-pointer text-sm">
              <input
                type="checkbox"
                checked={preferences.diet.includes(d)}
                onChange={() => toggleDiet(d)}
                className="w-4 h-4 accent-forest"
              />
              {d}
            </label>
          ))}
        </div>
      </div>

      <div className="card p-6 mt-6">
        <h2 className="font-display font-semibold text-forest mb-3">Cooking Skill</h2>
        <div className="flex gap-3">
          {skills.map((s) => (
            <button
              key={s.id}
              onClick={() => setPreferences((p) => ({ ...p, skill: s.id }))}
              className={`px-4 py-2 rounded-chip text-sm border ${
                preferences.skill === s.id
                  ? "bg-forest text-cream border-forest"
                  : "border-ink/10 hover:border-forest"
              }`}
            >
              {s.emoji} {s.id}
            </button>
          ))}
        </div>
      </div>

      <div className="card p-6 mt-6">
        <h2 className="font-display font-semibold text-forest mb-3">Preferred Cuisine</h2>
        <div className="flex flex-wrap gap-2">
          {cuisines.map((c) => (
            <button
              key={c.id}
              onClick={() => toggleCuisine(c.id)}
              className={`px-4 py-2 rounded-chip text-sm border ${
                preferences.cuisines.includes(c.id)
                  ? "bg-forest text-cream border-forest"
                  : "border-ink/10 hover:border-forest"
              }`}
            >
              {c.flag} {c.id}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
