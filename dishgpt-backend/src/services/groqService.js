import Groq from "groq-sdk";

let groqClient = null;

// Lazy init: only create the client when an AI function is actually called.
// This avoids crashing the whole server at startup if GROQ_API_KEY isn't
// set yet (e.g. while you're still setting up MongoDB) or if .env loads
// after this module does.
function getGroqClient() {
  if (!groqClient) {
    if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY.includes("xxxx")) {
      throw new Error(
        "GROQ_API_KEY is not set in .env yet. Get a free key from https://console.groq.com/keys and add it to .env, then restart the server."
      );
    }
    groqClient = new Groq({ apiKey: process.env.GROQ_API_KEY });
  }
  return groqClient;
}

// Using GPT-OSS 120B on Groq — free tier, fast, strong structured-JSON
// output. (llama-3.3-70b-versatile was deprecated by Groq in June 2026;
// this is their recommended replacement — check
// https://console.groq.com/docs/models if this ever needs to change again.)
const MODEL = "openai/gpt-oss-120b";

async function askGroqForJSON(systemPrompt, userPrompt) {
  const groq = getGroqClient();
  const completion = await groq.chat.completions.create({
    model: MODEL,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    temperature: 0.7,
    response_format: { type: "json_object" },
  });

  const raw = completion.choices[0]?.message?.content || "{}";
  try {
    return JSON.parse(raw);
  } catch {
    throw new Error("AI returned malformed JSON");
  }
}

/**
 * STEP 1: Ingredients → Understand
 * Normalizes messy/casual user input ("2 tomato, some paneer, pyaz") into
 * a clean list of standard ingredient names.
 */
export async function normalizeIngredients(rawText) {
  const system = `You are an ingredient-parsing assistant for a recipe app.
Extract a clean list of standardized ingredient names (English) from the user's
input, which may be casual, misspelled, or in Hindi/Hinglish (e.g. "pyaz" = onion,
"aloo" = potato). Respond ONLY with JSON: { "ingredients": ["onion", "potato", ...] }`;

  return askGroqForJSON(system, rawText);
}

/**
 * STEP 2 & 3: Match → Recommend
 * Given ingredients the user has (and optionally preferences), ask the AI to
 * recommend real, cookable recipes with a match percentage and clear
 * have/missing breakdown.
 */
export async function recommendRecipes(ingredients, preferences = {}) {
  const system = `You are DishGPT's recipe recommendation engine. Given a list of
ingredients a user has at home, suggest 3-5 realistic, cookable recipes (mostly
Indian home cooking unless preferences say otherwise). For each recipe compute a
matchPercentage (0-100) based on how many of the recipe's ingredients the user
already has. Respond ONLY with JSON in this exact shape:
{
  "recipes": [
    {
      "name": "string",
      "emoji": "single emoji",
      "cuisine": "string",
      "difficulty": "Easy | Medium | Hard",
      "time": number (minutes),
      "servings": number,
      "matchPercentage": number,
      "ingredients": [{ "name": "string", "amount": "string", "have": boolean }],
      "steps": ["string", ...]
    }
  ]
}`;

  const user = `User's available ingredients: ${ingredients.join(", ")}.
User preferences: ${JSON.stringify(preferences)}.
Suggest recipes now.`;

  return askGroqForJSON(system, user);
}

/**
 * STEP 4: Substitute
 * "Don't have X?" → AI suggests realistic substitutes with quantities.
 */
export async function suggestSubstitution(missingIngredient, recipeName) {
  const system = `You are a cooking assistant. The user is making "${recipeName}"
and is missing one ingredient. Suggest 2-3 realistic substitutes with quantities.
Respond ONLY with JSON: { "substitutes": [{ "item": "string", "amount": "string" }] }`;

  return askGroqForJSON(system, `Missing ingredient: ${missingIngredient}`);
}

/**
 * STEP 5: Personalize
 * Wraps recommendRecipes but folds in stored user preferences (diet, skill,
 * cuisines) — called from the /api/recipes/match route for logged-in users.
 */
export async function personalizedRecommendations(ingredients, user) {
  const preferences = {
    diet: user?.preferences?.diet || [],
    skill: user?.preferences?.skill || "Beginner",
    cuisines: user?.preferences?.cuisines || [],
  };
  return recommendRecipes(ingredients, preferences);
}
