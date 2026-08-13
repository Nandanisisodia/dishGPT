# DishGPT 🍳
**Got ingredients? We've got the recipe.**

AI-powered recipe generator that turns whatever's in your kitchen into personalised
recipe recommendations — reducing food waste with an ingredient-matching engine.

This is the **frontend**, fully working right now on mock data (no backend needed
to run/demo it). Backend + real AI wiring is the next step — see below.

---

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Project structure

```
dishgpt/
├── src/
│   ├── components/       # Reusable UI pieces
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── IngredientChip.jsx
│   │   ├── RecipeCard.jsx
│   │   ├── MatchBadge.jsx        ← the % match ring, DishGPT's signature element
│   │   └── SubstitutionPanel.jsx
│   ├── pages/             # One file per route
│   │   ├── Home.jsx
│   │   ├── AddIngredients.jsx
│   │   ├── RecipeResults.jsx
│   │   ├── RecipeDetail.jsx
│   │   ├── MyPantry.jsx
│   │   ├── SavedRecipes.jsx
│   │   ├── ShoppingList.jsx
│   │   └── Profile.jsx
│   ├── context/
│   │   └── AppContext.jsx  # Global state: pantry, saved recipes, shopping list, prefs
│   ├── data/
│   │   └── mockData.js     # Stand-in for backend/AI responses (see below)
│   ├── App.jsx              # Routes
│   ├── main.jsx
│   └── index.css
├── tailwind.config.js       # Design tokens: colors, fonts, radius, shadow
└── index.html
```

## Design tokens used

| Token | Value | Use |
|---|---|---|
| `cream` | `#F8F3EA` | page background |
| `forest` | `#1F3B2C` | headings, primary buttons |
| `clay` | `#E8875B` | accents, warnings, highlights |
| `sage` | `#A9C3A0` | soft success/secondary tags |
| Font: `Fraunces` | display/headings | |
| Font: `Inter` | body/UI text | |
| Font: `JetBrains Mono` | percentages, amounts, data | |

## What's mocked right now

`src/data/mockData.js` contains 5 sample recipes and simulates:
- `getRecipesForIngredients(ids)` → matching + sorting logic
- `calculateMatch(recipe, ids)` → the % match calculation
- `matchTier(pct)` → green/yellow/red tiering

**This is exactly the shape your backend API should return.** When you build the
backend, replace calls to these functions with real `fetch()` calls, e.g.:

```js
// Instead of: getRecipesForIngredients(selectedIngredients)
const res = await fetch(`${import.meta.env.VITE_API_URL}/api/recipes/match`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ ingredients: selectedIngredients }),
});
const recipes = await res.json();
```

## Next: Backend (when you're ready)

Planned stack (all free-tier friendly):
- **Node.js + Express** — REST API
- **MongoDB Atlas** (free 512MB cluster) — store users, recipes, pantry, saved lists
- **Groq API** (free, no credit card, fast Llama models) — the actual "AI" for:
  - Understanding/normalizing ingredient input
  - Recipe generation & recommendation from ingredient sets
  - Substitution suggestions
  - Personalization based on profile preferences
- **JWT auth** — free, self-hosted, no external service needed
- **Deploy**: Vercel (frontend) + Render or Railway free tier (backend) + MongoDB Atlas (DB)

Suggested API routes to build first:
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/recipes/match          → { ingredients: [] } → ranked recipes + match %
GET    /api/recipes/:id
POST   /api/recipes/:id/substitute → { missingIngredient } → AI substitution suggestions
GET    /api/pantry
POST   /api/pantry
GET    /api/saved-recipes
POST   /api/saved-recipes/:id
GET    /api/shopping-list
POST   /api/shopping-list
GET    /api/profile
PUT    /api/profile
```

We'll build this part next — this README is your checklist for that conversation.
