// This file simulates AI backend responses so the frontend works standalone.
// When the real backend + Groq API is connected, these functions will be
// replaced by actual fetch() calls to your Express routes (see README.md).

export const ingredientCategories = [
  {
    name: "Vegetables",
    items: [
      { id: "potato", label: "Potato", emoji: "🥔" },
      { id: "tomato", label: "Tomato", emoji: "🍅" },
      { id: "onion", label: "Onion", emoji: "🧅" },
      { id: "carrot", label: "Carrot", emoji: "🥕" },
      { id: "chilli", label: "Chilli", emoji: "🌶️" },
      { id: "capsicum", label: "Capsicum", emoji: "🫑" },
      { id: "spinach", label: "Spinach", emoji: "🥬" },
      { id: "sweet_potato", label: "Sweet Potato", emoji: "🍠" },
    ],
  },
  {
    name: "Dairy",
    items: [
      { id: "milk", label: "Milk", emoji: "🥛" },
      { id: "cheese", label: "Cheese", emoji: "🧀" },
      { id: "curd", label: "Curd", emoji: "🥣" },
      { id: "butter", label: "Butter", emoji: "🧈" },
      { id: "paneer", label: "Paneer", emoji: "🧊" },
    ],
  },
  {
    name: "Grains",
    items: [
      { id: "rice", label: "Rice", emoji: "🍚" },
      { id: "flour", label: "Wheat Flour", emoji: "🌾" },
      { id: "bread", label: "Bread", emoji: "🍞" },
      { id: "oats", label: "Oats", emoji: "🥣" },
    ],
  },
  {
    name: "Proteins & Others",
    items: [
      { id: "egg", label: "Egg", emoji: "🥚" },
      { id: "cumin", label: "Cumin", emoji: "🌰" },
      { id: "coriander", label: "Coriander", emoji: "🌿" },
      { id: "oil", label: "Cooking Oil", emoji: "🫙" },
    ],
  },
];

export const allIngredients = ingredientCategories.flatMap((c) => c.items);

export const mockRecipes = [
  {
    id: "aloo-tamatar-sabzi",
    name: "Aloo Tamatar Sabzi",
    emoji: "🍛",
    rating: 4.8,
    time: 25,
    difficulty: "Easy",
    diet: "Vegetarian",
    servings: 2,
    cuisine: "Indian",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&q=80",
    have: ["potato", "tomato", "onion"],
    missing: ["cumin"],
    ingredients: [
      { name: "Potato", amount: "3", have: true },
      { name: "Tomato", amount: "2", have: true },
      { name: "Onion", amount: "1", have: true },
      { name: "Cooking Oil", amount: "2 tbsp", have: true },
      { name: "Cumin", amount: "1 tsp", have: false },
    ],
    steps: [
      "Heat oil in a pan and add cumin seeds until they crackle.",
      "Add chopped onions and sauté until golden brown.",
      "Add chopped tomatoes and cook until soft and mushy.",
      "Add diced potatoes, salt, and spices. Mix well.",
      "Cover and cook on low heat for 15 minutes, stirring occasionally.",
      "Garnish with coriander and serve hot with roti or rice.",
    ],
    substitutions: {
      Cumin: [
        { item: "Coriander seeds (crushed)", amount: "1 tsp" },
        { item: "Garam masala", amount: "1/2 tsp" },
      ],
    },
  },
  {
    id: "vegetable-fried-rice",
    name: "Vegetable Fried Rice",
    emoji: "🍚",
    rating: 4.6,
    time: 30,
    difficulty: "Easy",
    diet: "Vegetarian",
    servings: 3,
    cuisine: "Chinese",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80",
    have: ["rice", "carrot", "capsicum", "onion"],
    missing: ["spring_onion"],
    ingredients: [
      { name: "Rice", amount: "2 cups (cooked)", have: true },
      { name: "Carrot", amount: "1, diced", have: true },
      { name: "Capsicum", amount: "1, diced", have: true },
      { name: "Onion", amount: "1, sliced", have: true },
      { name: "Spring Onion", amount: "for garnish", have: false },
    ],
    steps: [
      "Heat oil in a wok on high flame.",
      "Add onions and stir-fry for a minute.",
      "Add carrots and capsicum, stir-fry for 2-3 minutes.",
      "Add cooked rice and soy sauce, toss everything together.",
      "Cook for another 3-4 minutes on high flame.",
      "Garnish with spring onion and serve hot.",
    ],
    substitutions: {
      "Spring Onion": [
        { item: "Coriander leaves", amount: "handful" },
        { item: "Skip entirely", amount: "-" },
      ],
    },
  },
  {
    id: "aloo-paratha",
    name: "Aloo Paratha",
    emoji: "🥔",
    rating: 4.9,
    time: 40,
    difficulty: "Medium",
    diet: "Vegetarian",
    servings: 2,
    cuisine: "Indian",
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=800&q=80",
    have: ["potato", "flour"],
    missing: ["curd", "coriander"],
    ingredients: [
      { name: "Wheat Flour", amount: "2 cups", have: true },
      { name: "Potato", amount: "3, boiled & mashed", have: true },
      { name: "Curd", amount: "2 tbsp", have: false },
      { name: "Coriander", amount: "2 tbsp, chopped", have: false },
      { name: "Cooking Oil", amount: "as needed", have: true },
    ],
    steps: [
      "Knead the wheat flour into a soft dough using water. Rest for 15 minutes.",
      "Mash boiled potatoes with spices and chopped coriander.",
      "Divide dough into balls and stuff each with the potato mixture.",
      "Roll gently into a flat paratha, being careful not to tear it.",
      "Cook on a hot tawa with oil until golden brown on both sides.",
      "Serve hot with curd and pickle.",
    ],
    substitutions: {
      Curd: [
        { item: "Greek yoghurt", amount: "2 tbsp" },
        { item: "Butter", amount: "1 tbsp" },
      ],
      Coriander: [{ item: "Mint leaves", amount: "1 tbsp, chopped" }],
    },
  },
  {
    id: "aloo-fry",
    name: "Aloo Fry",
    emoji: "🥔",
    rating: 4.5,
    time: 20,
    difficulty: "Easy",
    diet: "Vegetarian",
    servings: 2,
    cuisine: "Indian",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800&q=80",
    have: ["potato", "onion"],
    missing: [],
    ingredients: [
      { name: "Potato", amount: "4, cubed", have: true },
      { name: "Onion", amount: "1, sliced", have: true },
      { name: "Cooking Oil", amount: "2 tbsp", have: true },
    ],
    steps: [
      "Heat oil in a pan and add sliced onions.",
      "Add cubed potatoes and mix well.",
      "Cover and cook on low flame, stirring occasionally, until crisp.",
      "Season with salt and chilli powder, serve hot.",
    ],
    substitutions: {},
  },
  {
    id: "paneer-tikka",
    name: "Paneer Tikka",
    emoji: "🧀",
    rating: 4.7,
    time: 35,
    difficulty: "Medium",
    diet: "Vegetarian",
    servings: 3,
    cuisine: "Indian",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&q=80",
    have: ["paneer", "capsicum", "curd"],
    missing: ["ginger_garlic_paste"],
    ingredients: [
      { name: "Paneer", amount: "250g, cubed", have: true },
      { name: "Capsicum", amount: "1, cubed", have: true },
      { name: "Curd", amount: "1/2 cup", have: true },
      { name: "Ginger Garlic Paste", amount: "1 tbsp", have: false },
    ],
    steps: [
      "Whisk curd with spices and ginger garlic paste to make the marinade.",
      "Add paneer and capsicum cubes, coat well. Marinate for 20 minutes.",
      "Skewer the pieces alternately.",
      "Grill or pan-cook until edges are lightly charred.",
      "Serve with mint chutney.",
    ],
    substitutions: {
      "Ginger Garlic Paste": [{ item: "Fresh ginger + garlic, minced", amount: "1 tsp each" }],
    },
  },
];

// --- Offline fallback ---
// mockRecipes above is used ONLY if the backend (localhost:5000) can't be
// reached — see RecipeResults.jsx and RecipeDetail.jsx. This keeps the demo
// working even if the server isn't running. Matching logic itself now lives
// in src/utils/recipeMatching.js and is shared between real and mock data.

