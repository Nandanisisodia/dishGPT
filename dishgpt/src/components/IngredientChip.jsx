import React from "react";

export default function IngredientChip({ emoji, label, selected, onClick, onRemove }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`chip ${selected ? "chip-selected" : ""}`}
    >
      <span aria-hidden="true">{emoji}</span>
      <span>{label}</span>
      {selected && onRemove && (
        <span
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="ml-1 text-cream/70 hover:text-cream"
          aria-label={`Remove ${label}`}
        >
          ×
        </span>
      )}
    </button>
  );
}
