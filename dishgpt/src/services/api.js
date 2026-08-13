// All backend calls live here. If the backend isn't running, callers can
// catch the error and fall back to mock data so the demo never fully breaks.

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function getToken() {
  return localStorage.getItem("dishgpt_token");
}

async function handleResponse(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || `Request failed (${res.status})`);
  }
  return res.json();
}

// Wraps fetch with the Authorization header attached, for routes that
// require a logged-in user.
async function authFetch(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  return handleResponse(res);
}

// ---------- Public recipe endpoints ----------

export async function fetchRecipes(query = "") {
  const url = query ? `${API_URL}/recipes?q=${encodeURIComponent(query)}` : `${API_URL}/recipes`;
  const res = await fetch(url);
  return handleResponse(res);
}

export async function fetchRecipeById(id) {
  const res = await fetch(`${API_URL}/recipes/${id}`);
  return handleResponse(res);
}

export async function matchRecipesAI(ingredients) {
  const token = getToken();
  const res = await fetch(`${API_URL}/recipes/match`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({ ingredients }),
  });
  return handleResponse(res);
}

export async function fetchSubstitution(recipeId, missingIngredient, recipeName) {
  const res = await fetch(`${API_URL}/recipes/${recipeId}/substitute`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ missingIngredient, recipeName }),
  });
  return handleResponse(res);
}

// ---------- Auth ----------

export async function registerUser({ name, email, password }) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
  return handleResponse(res);
}

export async function loginUser({ email, password }) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return handleResponse(res);
}

export async function fetchMe() {
  return authFetch("/auth/me");
}

// ---------- Pantry ----------

export async function getPantry() {
  return authFetch("/pantry");
}

export async function setPantry(pantry) {
  return authFetch("/pantry", { method: "POST", body: JSON.stringify({ pantry }) });
}

// ---------- Saved recipes ----------

export async function getSavedRecipes() {
  return authFetch("/saved-recipes");
}

export async function toggleSavedRecipeAPI(recipe) {
  return authFetch("/saved-recipes", {
    method: "POST",
    body: JSON.stringify({ recipeId: recipe.id, recipe }),
  });
}

// ---------- Shopping list ----------

export async function getShoppingListAPI() {
  return authFetch("/shopping-list");
}

export async function addShoppingItemsAPI(items) {
  return authFetch("/shopping-list", { method: "POST", body: JSON.stringify({ items }) });
}

export async function updateShoppingItemAPI(itemId, checked) {
  return authFetch(`/shopping-list/${itemId}`, { method: "PATCH", body: JSON.stringify({ checked }) });
}

export async function deleteShoppingItemAPI(itemId) {
  return authFetch(`/shopping-list/${itemId}`, { method: "DELETE" });
}

// ---------- Profile ----------

export async function getProfileAPI() {
  return authFetch("/profile");
}

export async function updateProfileAPI(preferences) {
  return authFetch("/profile", { method: "PUT", body: JSON.stringify(preferences) });
}
