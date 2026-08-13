// Run with: node src/utils/seed.js
// Populates the Recipe collection with curated sample recipes so the app
// has real data to show even before the AI generation path is fully wired.

import dotenv from "dotenv";
import mongoose from "mongoose";
import dns from "node:dns";
import Recipe from "../models/Recipe.js";

dotenv.config();

// Fixes ECONNREFUSED on querySrv for ISPs/networks that block SRV DNS lookups.
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const recipes = [
  {
    name: "Aloo Tamatar Sabzi",
    emoji: "🍛",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&q=80",
    cuisine: "Indian",
    diet: "Vegetarian",
    difficulty: "Easy",
    time: 25,
    servings: 2,
    rating: 4.8,
    ingredients: [
      { name: "Potato", amount: "3" },
      { name: "Tomato", amount: "2" },
      { name: "Onion", amount: "1" },
      { name: "Cooking Oil", amount: "2 tbsp" },
      { name: "Cumin", amount: "1 tsp" },
    ],
    steps: [
      "Heat oil in a pan and add cumin seeds until they crackle.",
      "Add chopped onions and sauté until golden brown.",
      "Add chopped tomatoes and cook until soft and mushy.",
      "Add diced potatoes, salt, and spices. Mix well.",
      "Cover and cook on low heat for 15 minutes, stirring occasionally.",
      "Garnish with coriander and serve hot with roti or rice.",
    ],
    substitutions: { Cumin: [{ item: "Coriander seeds (crushed)", amount: "1 tsp" }] },
    tags: ["potato", "tomato", "onion", "quick", "weeknight"],
  },
  {
    name: "Vegetable Fried Rice",
    emoji: "🍚",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80",
    cuisine: "Chinese",
    diet: "Vegetarian",
    difficulty: "Easy",
    time: 30,
    servings: 3,
    rating: 4.6,
    ingredients: [
      { name: "Rice", amount: "2 cups (cooked)" },
      { name: "Carrot", amount: "1, diced" },
      { name: "Capsicum", amount: "1, diced" },
      { name: "Onion", amount: "1, sliced" },
      { name: "Spring Onion", amount: "for garnish" },
    ],
    steps: [
      "Heat oil in a wok on high flame.",
      "Add onions and stir-fry for a minute.",
      "Add carrots and capsicum, stir-fry for 2-3 minutes.",
      "Add cooked rice and soy sauce, toss everything together.",
      "Cook for another 3-4 minutes on high flame.",
      "Garnish with spring onion and serve hot.",
    ],
    substitutions: { "Spring Onion": [{ item: "Coriander leaves", amount: "handful" }] },
    tags: ["rice", "carrot", "capsicum", "leftover-rice"],
  },
  {
    name: "Aloo Paratha",
    emoji: "🥔",
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=800&q=80",
    cuisine: "Indian",
    diet: "Vegetarian",
    difficulty: "Medium",
    time: 40,
    servings: 2,
    rating: 4.9,
    ingredients: [
      { name: "Wheat Flour", amount: "2 cups" },
      { name: "Potato", amount: "3, boiled & mashed" },
      { name: "Curd", amount: "2 tbsp" },
      { name: "Coriander", amount: "2 tbsp, chopped" },
      { name: "Cooking Oil", amount: "as needed" },
    ],
    steps: [
      "Knead the wheat flour into a soft dough using water. Rest for 15 minutes.",
      "Mash boiled potatoes with spices and chopped coriander.",
      "Divide dough into balls and stuff each with the potato mixture.",
      "Roll gently into a flat paratha, being careful not to tear it.",
      "Cook on a hot tawa with oil until golden brown on both sides.",
      "Serve hot with curd and pickle.",
    ],
    substitutions: { Curd: [{ item: "Greek yoghurt", amount: "2 tbsp" }] },
    tags: ["potato", "flour", "breakfast"],
  },
  {
    name: "Aloo Fry",
    emoji: "🥔",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800&q=80",
    cuisine: "Indian",
    diet: "Vegetarian",
    difficulty: "Easy",
    time: 20,
    servings: 2,
    rating: 4.5,
    ingredients: [
      { name: "Potato", amount: "4, cubed" },
      { name: "Onion", amount: "1, sliced" },
      { name: "Cooking Oil", amount: "2 tbsp" },
    ],
    steps: [
      "Heat oil in a pan and add sliced onions.",
      "Add cubed potatoes and mix well.",
      "Cover and cook on low flame, stirring occasionally, until crisp.",
      "Season with salt and chilli powder, serve hot.",
    ],
    substitutions: {},
    tags: ["potato", "onion", "minimal-ingredients"],
  },
  {
    name: "Paneer Tikka",
    emoji: "🧀",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&q=80",
    cuisine: "Indian",
    diet: "Vegetarian",
    difficulty: "Medium",
    time: 35,
    servings: 3,
    rating: 4.7,
    ingredients: [
      { name: "Paneer", amount: "250g, cubed" },
      { name: "Capsicum", amount: "1, cubed" },
      { name: "Curd", amount: "1/2 cup" },
      { name: "Ginger Garlic Paste", amount: "1 tbsp" },
    ],
    steps: [
      "Whisk curd with spices and ginger garlic paste to make the marinade.",
      "Add paneer and capsicum cubes, coat well. Marinate for 20 minutes.",
      "Skewer the pieces alternately.",
      "Grill or pan-cook until edges are lightly charred.",
      "Serve with mint chutney.",
    ],
    substitutions: { "Ginger Garlic Paste": [{ item: "Fresh ginger + garlic, minced", amount: "1 tsp each" }] },
    tags: ["paneer", "capsicum", "party"],
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected. Seeding recipes...");

  await Recipe.deleteMany({});
  await Recipe.insertMany(recipes);

  console.log(`✅ Seeded ${recipes.length} recipes.`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
