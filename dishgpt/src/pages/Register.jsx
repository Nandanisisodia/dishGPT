import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register, authError } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    const ok = await register(form);
    setSubmitting(false);
    if (ok) navigate("/");
  }

  return (
    <div className="max-w-sm mx-auto px-6 py-20">
      <h1 className="font-display text-3xl font-semibold text-forest text-center">Create your account</h1>
      <p className="text-center text-ink/55 mt-1">Save recipes, build a pantry, get personalized picks.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label className="text-sm font-medium text-ink/70">Name</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full mt-1 px-4 py-2.5 rounded-chip border border-ink/10 bg-white text-sm focus:border-forest outline-none"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-ink/70">Email</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="w-full mt-1 px-4 py-2.5 rounded-chip border border-ink/10 bg-white text-sm focus:border-forest outline-none"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-ink/70">Password</label>
          <input
            type="password"
            required
            minLength={6}
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            className="w-full mt-1 px-4 py-2.5 rounded-chip border border-ink/10 bg-white text-sm focus:border-forest outline-none"
          />
          <p className="text-xs text-ink/40 mt-1">At least 6 characters.</p>
        </div>

        {authError && <p className="text-sm text-clay-dark">{authError}</p>}

        <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-50">
          {submitting ? "Creating account..." : "Sign Up"}
        </button>
      </form>

      <p className="text-center text-sm text-ink/55 mt-6">
        Already have an account?{" "}
        <Link to="/login" className="text-forest font-semibold hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
