import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-display text-lg font-semibold text-forest">
          Dish<span className="text-clay">GPT</span>
        </p>
        <p className="font-body text-sm text-ink/50">
          Got ingredients? We've got the recipe. Built with AI, for home cooks.
        </p>
      </div>
    </footer>
  );
}
