import React, { createContext, useContext, useState, useMemo, useEffect, useCallback } from "react";
import { useAuth } from "./AuthContext";
import {
  getPantry,
  setPantry as setPantryAPI,
  getSavedRecipes,
  toggleSavedRecipeAPI,
  getShoppingListAPI,
  addShoppingItemsAPI,
  updateShoppingItemAPI,
  deleteShoppingItemAPI,
  getProfileAPI,
  updateProfileAPI,
} from "../services/api";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const { isAuthenticated, token } = useAuth();

  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [shoppingList, setShoppingList] = useState([]); // [{ id?, name, checked }]
  const [aiResults, setAiResults] = useState([]);
  const [preferences, setPreferences] = useState({
    diet: [],
    skill: "Beginner",
    cuisines: [],
  });

  // ---- Pull server state in on login ----
  useEffect(() => {
    if (!isAuthenticated) return;

    (async () => {
      try {
        const { pantry } = await getPantry();
        if (pantry?.length) setSelectedIngredients(pantry);
      } catch {}

      try {
        const recipes = await getSavedRecipes();
        setSavedRecipes(recipes);
      } catch {}

      try {
        const items = await getShoppingListAPI();
        setShoppingList(items.map((i) => ({ id: i._id, name: i.name, checked: i.checked })));
      } catch {}

      try {
        const { preferences: prefs } = await getProfileAPI();
        if (prefs) setPreferences(prefs);
      } catch {}
    })();
  }, [isAuthenticated, token]);

  // ---- Ingredients / Pantry ----
  const toggleIngredient = useCallback(
    (id) => {
      setSelectedIngredients((prev) => {
        const next = prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id];
        if (isAuthenticated) setPantryAPI(next).catch(() => {});
        return next;
      });
    },
    [isAuthenticated]
  );

  const clearIngredients = () => {
    setSelectedIngredients([]);
    if (isAuthenticated) setPantryAPI([]).catch(() => {});
  };

  // ---- Saved recipes ----
  const toggleSavedRecipe = useCallback(
    (recipe) => {
      const currentlySaved = savedRecipes.some((r) => r.id === recipe.id);
      setSavedRecipes((prev) =>
        currentlySaved ? prev.filter((r) => r.id !== recipe.id) : [...prev, recipe]
      );
      if (isAuthenticated) {
        toggleSavedRecipeAPI(recipe).catch(() => {});
      }
    },
    [savedRecipes, isAuthenticated]
  );

  const isRecipeSaved = (id) => savedRecipes.some((r) => r.id === id);

  // ---- Shopping list ----
  const addToShoppingList = useCallback(
    (items) => {
      setShoppingList((prev) => {
        const existingNames = prev.map((i) => i.name);
        const newItems = items
          .filter((name) => !existingNames.includes(name))
          .map((name) => ({ name, checked: false }));
        return [...prev, ...newItems];
      });
      if (isAuthenticated) {
        addShoppingItemsAPI(items)
          .then((serverItems) => {
            setShoppingList(serverItems.map((i) => ({ id: i._id, name: i.name, checked: i.checked })));
          })
          .catch(() => {});
      }
    },
    [isAuthenticated]
  );

  const toggleShoppingItem = useCallback(
    (name) => {
      setShoppingList((prev) => {
        const item = prev.find((i) => i.name === name);
        const nextChecked = item ? !item.checked : true;
        if (isAuthenticated && item?.id) {
          updateShoppingItemAPI(item.id, nextChecked).catch(() => {});
        }
        return prev.map((i) => (i.name === name ? { ...i, checked: nextChecked } : i));
      });
    },
    [isAuthenticated]
  );

  const removeShoppingItem = useCallback(
    (name) => {
      setShoppingList((prev) => {
        const item = prev.find((i) => i.name === name);
        if (isAuthenticated && item?.id) {
          deleteShoppingItemAPI(item.id).catch(() => {});
        }
        return prev.filter((i) => i.name !== name);
      });
    },
    [isAuthenticated]
  );

  // ---- Preferences ----
  const updatePreferences = useCallback(
    (updater) => {
      setPreferences((prev) => {
        const next = typeof updater === "function" ? updater(prev) : updater;
        if (isAuthenticated) updateProfileAPI(next).catch(() => {});
        return next;
      });
    },
    [isAuthenticated]
  );

  const value = useMemo(
    () => ({
      selectedIngredients,
      toggleIngredient,
      clearIngredients,
      savedRecipes,
      toggleSavedRecipe,
      isRecipeSaved,
      shoppingList,
      addToShoppingList,
      toggleShoppingItem,
      removeShoppingItem,
      preferences,
      setPreferences: updatePreferences,
      aiResults,
      setAiResults,
    }),
    [
      selectedIngredients,
      savedRecipes,
      shoppingList,
      preferences,
      aiResults,
      toggleIngredient,
      toggleSavedRecipe,
      addToShoppingList,
      toggleShoppingItem,
      removeShoppingItem,
      updatePreferences,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
