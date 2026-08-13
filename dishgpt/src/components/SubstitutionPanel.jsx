import React, { useState } from "react";

export default function SubstitutionPanel({ ingredientName, options, fetchFn }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetched, setFetched] = useState(null);
  const [error, setError] = useState(null);

  const list = options || fetched;

  async function handleToggle() {
    const next = !open;
    setOpen(next);

    if (next && !options && !fetched && fetchFn && !loading) {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchFn();
        setFetched(data.substitutes || []);
      } catch (err) {
        setError("Couldn't fetch AI substitutions right now — check GROQ_API_KEY on the backend.");
      } finally {
        setLoading(false);
      }
    }
  }

  if (!options && !fetchFn) return null;

  return (
    <div className="mt-2">
      <button onClick={handleToggle} className="text-sm text-clay-dark font-semibold hover:underline">
        Don't have {ingredientName}? {open ? "▲" : "▼"}
      </button>
      {open && (
        <div className="mt-2 bg-clay/5 border border-clay/20 rounded-xl p-4">
          {loading && (
            <p className="text-sm text-ink/50 flex items-center gap-2">
              <span className="w-3.5 h-3.5 border-2 border-clay/30 border-t-clay rounded-full animate-spin" />
              Asking AI for substitutes...
            </p>
          )}
          {error && <p className="text-sm text-clay-dark">{error}</p>}
          {!loading && !error && list && list.length > 0 && (
            <>
              <p className="text-sm font-semibold text-forest mb-2">
                💡 You can substitute {ingredientName} with:
              </p>
              <ul className="space-y-1.5">
                {list.map((opt) => (
                  <li key={opt.item} className="text-sm text-ink/80 flex justify-between">
                    <span>🔁 {opt.item}</span>
                    <span className="font-mono text-ink/50">{opt.amount}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}
