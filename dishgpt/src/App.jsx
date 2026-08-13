import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AddIngredients from "./pages/AddIngredients";
import RecipeResults from "./pages/RecipeResults";
import RecipeDetail from "./pages/RecipeDetail";
import MyPantry from "./pages/MyPantry";
import SavedRecipes from "./pages/SavedRecipes";
import ShoppingList from "./pages/ShoppingList";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add-ingredients" element={<AddIngredients />} />
          <Route path="/results" element={<RecipeResults />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
          <Route path="/my-pantry" element={<MyPantry />} />
          <Route path="/saved" element={<SavedRecipes />} />
          <Route path="/shopping-list" element={<ShoppingList />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
