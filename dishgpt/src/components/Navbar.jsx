import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/add-ingredients", label: "Discover" },
  { to: "/my-pantry", label: "My Pantry" },
  { to: "/saved", label: "Saved" },
  { to: "/shopping-list", label: "Shopping List" },
];

export default function Navbar() {
  const { shoppingList } = useApp();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const uncheckedCount = shoppingList.filter((i) => !i.checked).length;

  return (
    <header className="sticky top-0 z-50 bg-ink text-cream">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" className="font-display text-xl font-semibold tracking-tight">
          Dish<span className="text-clay">GPT</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 font-body text-sm">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative transition-colors hover:text-clay ${
                  isActive ? "text-clay" : "text-cream/80"
                }`
              }
            >
              {link.label}
              {link.to === "/shopping-list" && uncheckedCount > 0 && (
                <span className="ml-1.5 inline-flex items-center justify-center w-4 h-4 text-[10px] font-mono bg-clay text-ink rounded-full">
                  {uncheckedCount}
                </span>
              )}
            </NavLink>
          ))}
        </div>

        {isAuthenticated ? (
          <div className="flex items-center gap-3">
            <Link
              to="/profile"
              className="text-sm font-semibold bg-cream text-ink px-4 py-2 rounded-chip hover:bg-clay hover:text-cream transition-colors"
            >
              {user?.name?.split(" ")[0] || "Profile"}
            </Link>
            <button
              onClick={() => {
                logout();
                navigate("/");
              }}
              className="text-sm text-cream/60 hover:text-clay transition-colors"
            >
              Logout
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="text-sm font-semibold bg-cream text-ink px-4 py-2 rounded-chip hover:bg-clay hover:text-cream transition-colors"
          >
            Log In
          </Link>
        )}
      </nav>
    </header>
  );
}
