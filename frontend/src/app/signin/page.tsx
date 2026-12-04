"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Boxes, ArrowRight, KeyRound, Mail, LogOut, CheckCircle2 } from "lucide-react";
import {
  API_BASE_URL,
  clearAuthSession,
  getStoredUser,
  setAuthSession,
  StoredUser,
} from "@/lib/api";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [nextPath, setNextPath] = useState("/dashboard");
  const [existingUser, setExistingUser] = useState<StoredUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setExistingUser(getStoredUser());
    const params = new URLSearchParams(window.location.search);
    const next = params.get("next");
    if (next && next.startsWith("/")) {
      setNextPath(next);
    }
  }, []);

  const handleLogin = async (targetEmail: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: targetEmail }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to sign in");
        setIsLoading(false);
        return;
      }

      setAuthSession(data.user, data.apiKey);
      router.push(nextPath);
    } catch {
      // Fallback to local demo session if backend is unavailable
      setAuthSession(
        { id: "demo-user", email: targetEmail.trim().toLowerCase() },
        "staas_dev_key"
      );
      router.push(nextPath);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    handleLogin(email.trim());
  };

  const handleSignOut = () => {
    clearAuthSession();
    setExistingUser(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center px-4">
      <Link
        href="/"
        className="flex items-center gap-2 text-blue-600 font-bold text-2xl tracking-tight mb-8"
      >
        <Boxes className="w-7 h-7" />
        <span>StaaS</span>
      </Link>

      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
        {existingUser ? (
          <div className="space-y-5">
            <div className="flex items-center gap-2.5 text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
              <span>Signed in as {existingUser.email}</span>
            </div>
            <div className="space-y-2.5">
              <Link
                href={nextPath}
                className="w-full py-2.5 px-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 text-sm"
              >
                Continue to Console
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/skills"
                className="w-full py-2.5 px-4 bg-slate-100 text-slate-700 font-medium rounded-xl hover:bg-slate-200 transition-colors flex items-center justify-center text-sm"
              >
                Browse Skills
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full py-2.5 px-4 border border-slate-200 text-slate-600 font-medium rounded-xl hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <LogOut className="w-4 h-4" />
                Sign Out &amp; Switch Account
              </button>
            </div>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">
              Sign in to StaaS
            </h1>
            <p className="text-sm text-slate-500 mb-6">
              Enter your email to sign in or automatically provision a developer account and API key.
            </p>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="developer@company.com"
                    className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 px-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoading ? "Signing in..." : "Continue with Email"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <div className="flex-1 h-px bg-slate-200" />
              <span className="text-xs text-slate-400 uppercase font-medium">or</span>
              <div className="flex-1 h-px bg-slate-200" />
            </div>

            <button
              type="button"
              disabled={isLoading}
              onClick={() => handleLogin("test@example.com")}
              className="w-full py-2.5 px-4 bg-slate-100 text-slate-700 font-medium rounded-xl hover:bg-slate-200 transition-colors flex items-center justify-center gap-2 text-sm disabled:opacity-50"
            >
              <KeyRound className="w-4 h-4 text-slate-500" />
              Continue with Demo Account (test@example.com)
            </button>
          </>
        )}
      </div>
    </div>
  );
}
