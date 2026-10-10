"use client";

import { useActionState } from "react";
import { loginAction } from "../actions";

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(loginAction, { error: "" });

  return (
    <main className="admin-login">
      <form className="admin-login__card" action={formAction}>
        <p className="admin-eyebrow">Makiling Botanic Gardens</p>
        <h1 className="admin-login__title">Admin sign in</h1>

        {state?.error ? (
          <p className="admin-alert admin-alert--error" role="alert">
            {state.error}
          </p>
        ) : null}

        <label className="admin-field">
          <span className="admin-field__label">Email</span>
          <input
            className="admin-field__input"
            type="email"
            name="email"
            autoComplete="username"
            required
          />
        </label>

        <label className="admin-field">
          <span className="admin-field__label">Password</span>
          <input
            className="admin-field__input"
            type="password"
            name="password"
            autoComplete="current-password"
            required
          />
        </label>

        <button className="admin-btn admin-btn--primary" type="submit" disabled={pending}>
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
