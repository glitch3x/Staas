"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Boxes, LogOut, User } from "lucide-react";
import { clearAuthSession, getStoredUser, StoredUser } from "@/lib/api";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<StoredUser | null>(null);

  useEffect(() => {
    setUser(getStoredUser());
  }, [pathname]);

  const handleSignOut = () => {
    clearAuthSession();
    setUser(null);
    router.refresh();
  };

  const linkClass = (href: string) =>
    `text-sm font-medium transition-colors ${
      pathname.startsWith(href)
        ? "text-blue-600 font-semibold"
        : "text-slate-600 hover:text-blue-600"
    }`;

  return (
    <header className="flex items-center justify-between px-8 py-5 border-b border-slate-200/60 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <Link href="/" className="flex items-center gap-2 text-blue-600 font-bold text-xl tracking-tight">
        <Boxes className="w-6 h-6" />
        <span>StaaS</span>
      </Link>

      <div className="flex items-center gap-6">
        <Link href="/skills" className={linkClass("/skills")}>
          Skills
        </Link>
        <Link href="/docs" className={linkClass("/docs")}>
          Docs
        </Link>

        {user ? (
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
              <User className="w-3.5 h-3.5 text-slate-500" />
              {user.email}
            </span>
            <button
              onClick={handleSignOut}
              title="Sign out"
              className="text-sm font-medium text-slate-500 hover:text-red-600 transition-colors flex items-center gap-1"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden md:inline">Sign Out</span>
            </button>
          </div>
        ) : (
          <Link href="/signin" className={linkClass("/signin")}>
            Sign In
          </Link>
        )}

        <Link
          href="/dashboard"
          className="px-5 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 shadow-sm shadow-blue-600/20 transition-all hover:shadow-md hover:shadow-blue-600/30"
        >
          Launch Console
        </Link>
      </div>
    </header>
  );
}
