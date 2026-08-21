# DishGPT Backend

Express + MongoDB + Groq AI backend for DishGPT.

## Folder structure

```
dishgpt-backend/
├── src/
│   ├── config/db.js              # MongoDB connection
│   ├── models/                   # Mongoose schemas
│   │   ├── User.js
│   │   ├── Recipe.js
│   │   ├── SavedRecipe.js
│   │   └── ShoppingListItem.js
│   ├── controllers/              # Route logic
│   │   ├── authController.js
│   │   ├── recipeController.js
│   │   ├── pantryController.js
│   │   ├── savedRecipeController.js
│   │   ├── shoppingListController.js
│   │   └── profileController.js
│   ├── routes/                   # Express routers, one per resource
│   ├── middleware/
│   │   ├── auth.js               # JWT protect() + optionalAuth()
│   │   └── errorHandler.js
│   ├── services/
│   │   └── groqService.js        # All AI calls live here
│   ├── utils/seed.js             # Seeds 5 sample recipes into MongoDB
│   └── server.js                 # App entry point
└── package.json
```

## Step-by-step setup (you'll need to do this part yourself — takes ~10 min)

### 1. Get a free MongoDB Atlas database
1. Go to https://cloud.mongodb.com and sign up.
2. Create a free **M0 cluster**.
3. Under **Database Access**, create a user with a password.
4. Under **Network Access**, add `0.0.0.0/0` (allow from anywhere) for now.
5. Click **Connect → Drivers**, copy the connection string. It looks like:
   `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/`
6. Paste it into `.env` as `MONGODB_URI` (add `/dishgpt` before the `?` to name the database).

### 2. Get a Groq API key
1. Go to https://console.groq.com and sign up.
2. Go to **API Keys → Create API Key**.
3. Paste it into `.env` as `GROQ_API_KEY`.

### 3. Install and run
```bash
Make .env file
# edit .env with your real MONGODB_URI, GROQ_API_KEY, and a random JWT_SECRET

npm install
node src/utils/seed.js   # populates 5 sample recipes into your DB (optional but recommended)
npm run dev              # starts on http://localhost:5000
```

### 4. Connect the frontend
In your frontend project, create a `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```
Then replace the mock functions in `src/data/mockData.js` with real `fetch()` calls
to these endpoints (see comments in that file for exact shape).

## API Reference

| Method | Route | Auth? | Description |
|---|---|---|---|
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | Login, get JWT |
| GET | `/api/auth/me` | Yes | Get current user |
| POST | `/api/recipes/match` | Optional | `{ ingredients: [] }` → AI-recommended recipes with match % |
| GET | `/api/recipes` | No | List/search curated recipes (`?q=potato`) |
| GET | `/api/recipes/:id` | No | Get one curated recipe |
| POST | `/api/recipes/:id/substitute` | No | `{ missingIngredient, recipeName }` → AI substitution ideas |
| GET/POST | `/api/pantry` | Yes | Get/replace the user's pantry ingredient list |
| GET | `/api/saved-recipes` | Yes | List saved recipes |
| POST | `/api/saved-recipes/:recipeId` | Yes | Toggle save/unsave |
| GET/POST/PATCH/DELETE | `/api/shopping-list` | Yes | Manage shopping list items |
| GET/PUT | `/api/profile` | Yes | Get/update diet, skill, cuisine preferences |

## How the AI actually works (`src/services/groqService.js`)

This is the file that matters most for your resume talking points:

- **`normalizeIngredients(rawText)`** — turns messy input ("pyaz, 2 tomato") into
  a clean ingredient list. Understand step.
- **`recommendRecipes(ingredients, preferences)`** — the core Match → Recommend →
  Generate step. Sends ingredients to Groq (Llama 3.3 70B) with a strict JSON
  schema and gets back ranked recipes with match percentages.
- **`suggestSubstitution(missingIngredient, recipeName)`** — Substitute step.
- **`personalizedRecommendations(ingredients, user)`** — Personalize step, folds
  in the logged-in user's diet/skill/cuisine preferences.

All calls use Groq's `response_format: { type: "json_object" }` so the AI is
forced to return structured, parseable JSON instead of free-form text — this
is what makes the recipe cards, match rings, and ingredient tables on the
frontend reliably render real data.

## Deployment

- **Backend** → Render.com
- **Database** → on MongoDB Atlas M0.
- **Frontend** → Vercel (import the frontend repo, set `VITE_API_URL` to your
  deployed backend URL).
