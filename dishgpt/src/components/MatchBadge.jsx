import React from "react";
import { matchTier } from "../utils/recipeMatching";

const COLOR_MAP = {
  green: { ring: "#3F8B4C", bg: "#E7F3E8" },
  yellow: { ring: "#D69A2D", bg: "#FBF1DE" },
  red: { ring: "#D2593F", bg: "#FBE7E2" },
};

// Signature element of DishGPT: a small circular "match ring" that appears
// on every recipe card and detail page. It's the visual shorthand users
// learn to trust instantly, like a nutrition score.
export default function MatchBadge({ percentage, size = 56 }) {
  const tier = matchTier(percentage);
  const colors = COLOR_MAP[tier.color];
  const radius = (size - 6) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill={colors.bg}
          stroke={colors.bg}
          strokeWidth="5"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colors.ring}
          strokeWidth="5"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <span
        className="absolute font-mono font-semibold"
        style={{ fontSize: size * 0.24, color: colors.ring }}
      >
        {percentage}%
      </span>
    </div>
  );
}
