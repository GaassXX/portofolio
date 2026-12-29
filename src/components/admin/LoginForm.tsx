"use client";

import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Lock,
} from "lucide-react";
import Link from "next/link";
import { useActionState, useState } from "react";
import { signInAction } from "@/actions/auth";

export function LoginForm({ nextPath }: { nextPath: string }) {
  const [state, formAction, isPending] = useActionState(signInAction, null);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0B1222]/90 p-8 shadow-2xl shadow-black/50 backdrop-blur-md">
      <div className="mb-7 text-center">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-600/15 text-xl font-extrabold tracking-tight text-white">
          R<span className="text-[#2563EB]">B</span>
        </div>
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-white">
          Local Admin Workspace
        </h1>
        <p className="mt-1.5 text-sm text-[#94A3B8]">
          Enter your local CMS password to manage{" "}
          <code className="font-mono text-xs text-blue-300">portfolio.json</code>.
        </p>
      </div>

      <form action={formAction} className="space-y-5">
        <input type="hidden" name="next" value={nextPath} />

        <div>
          <label
            htmlFor="login-password"
            className="mb-2 block text-xs font-semibold text-[#94A3B8]"
          >
            Local Admin Password
          </label>
          <div className="relative">
            <Lock
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
              strokeWidth={1.75}
            />
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              autoComplete="current-password"
              placeholder="LOCAL_ADMIN_PASSWORD"
              className="w-full rounded-xl border border-white/10 bg-[#060B19] py-3 pl-10 pr-11 text-sm text-white placeholder:text-[#64748B] transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-white/5 hover:text-white"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" strokeWidth={1.75} />
              ) : (
                <Eye className="h-4 w-4" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {state && !state.success && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs leading-relaxed text-red-300"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
              strokeWidth={1.75}
            />
            <span>{state.message}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
              <span>Unlocking...</span>
            </>
          ) : (
            <span>Unlock Workspace</span>
          )}
        </button>
      </form>

      <div className="mt-7 border-t border-white/10 pt-5 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#3B82F6]" strokeWidth={1.75} />
          <span>Back to Public Portfolio</span>
        </Link>
      </div>
    </div>
  );
}
