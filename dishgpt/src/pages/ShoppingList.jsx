import React from "react";
import { useApp } from "../context/AppContext";

export default function ShoppingList() {
  const { shoppingList, toggleShoppingItem, removeShoppingItem } = useApp();

  return (
    <div className="max-w-2xl mx-auto px-6 py-14">
      <h1 className="font-display text-3xl font-semibold text-forest">My Shopping List</h1>
      <p className="text-ink/55 mt-1">Missing ingredients you've added from recipes.</p>

      {shoppingList.length === 0 ? (
        <div className="card p-10 text-center mt-10">
          <p className="text-4xl mb-3">🛒</p>
          <p className="text-ink/60">
            Nothing here yet. Add missing ingredients from any recipe page.
          </p>
        </div>
      ) : (
        <div className="card divide-y divide-ink/5 mt-8">
          {shoppingList.map((item) => (
            <div key={item.name} className="px-5 py-4 flex items-center justify-between">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() => toggleShoppingItem(item.name)}
                  className="w-5 h-5 accent-forest"
                />
                <span className={item.checked ? "line-through text-ink/35" : "text-ink/80"}>
                  {item.name}
                </span>
              </label>
              <button
                onClick={() => removeShoppingItem(item.name)}
                className="text-ink/30 hover:text-clay text-sm"
                aria-label={`Remove ${item.name}`}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
