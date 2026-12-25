"use client";

import { useAuth } from "@workos-inc/authkit-nextjs/components";
import { signOutAction } from "./auth/actions";

export function NavAuth() {
  const { user, loading } = useAuth();

  if (loading) return null;

  if (user) {
    return (
      <form action={signOutAction} className="flex items-center gap-3">
        <span className="text-sm text-zinc-600 dark:text-zinc-400">
          {user.firstName ?? user.email}
        </span>
        <button
          type="submit"
          className="rounded-full border border-black/[.08] px-4 py-1.5 text-sm font-medium dark:border-white/[.145]"
        >
          Sign out
        </button>
      </form>
    );
  }

  return (
    <a
      href="/sign-in"
      className="rounded-full bg-foreground px-4 py-1.5 text-sm font-medium text-background"
    >
      Sign in
    </a>
  );
}
