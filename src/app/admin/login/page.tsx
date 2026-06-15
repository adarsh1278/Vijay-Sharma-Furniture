"use client";

import { useFormState, useFormStatus } from "react-dom";
import { Lock } from "lucide-react";
import { loginAction, type LoginState } from "@/lib/actions/auth";

const initialState: LoginState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-lg bg-ink text-paper py-3 text-sm font-medium hover:bg-bark transition-colors disabled:opacity-60"
    >
      {pending ? "Signing in..." : "Sign in"}
    </button>
  );
}

export default function AdminLoginPage() {
  const [state, formAction] = useFormState(loginAction, initialState);

  return (
    <div className="min-h-screen flex items-center justify-center bg-mist px-6">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-paper">
            <Lock size={20} />
          </div>
          <h1 className="mt-4 font-display text-2xl text-ink">Owner sign in</h1>
          <p className="mt-1 text-sm text-slate">Vijay Sharma Furniture House</p>
        </div>

        <form action={formAction} className="rounded-xl border border-line bg-paper p-6 space-y-4">
          <div>
            <label htmlFor="email" className="field-label">
              Email
            </label>
            <input id="email" name="email" type="email" autoComplete="email" className="field-input" />
          </div>
          <div>
            <label htmlFor="password" className="field-label">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              className="field-input"
            />
          </div>

          {state.error && <p className="text-sm text-danger">{state.error}</p>}

          <SubmitButton />
        </form>
      </div>
    </div>
  );
}
