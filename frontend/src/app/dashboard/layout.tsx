"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Boxes,
  Key,
  LayoutGrid,
  TestTube2,
  CreditCard,
  Settings,
  LogOut,
  Compass,
  BookOpen,
} from "lucide-react";
import { clearAuthSession, getStoredUser, StoredUser } from "@/lib/api";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<StoredUser | null>(null);

  useEffect(() => {
    setUser(getStoredUser());
  }, [pathname]);

  const handleSignOut = () => {
    clearAuthSession();
    router.push("/signin");
  };

  const navLinkClass = (href: string, exact = false) => {
    const active = exact ? pathname === href : pathname.startsWith(href);
    return `flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${
      active
        ? "bg-blue-50 text-blue-700"
        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
    }`;
  };

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-200">
          <Link href="/" className="flex items-center gap-2 text-blue-600 font-bold text-xl tracking-tight">
            <Boxes className="w-6 h-6" />
            <span>StaaS</span>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-2">
            Overview
          </div>
          <Link href="/dashboard" className={navLinkClass("/dashboard", true)}>
            <LayoutGrid className="w-5 h-5" />
            Overview
          </Link>
          <Link href="/dashboard/keys" className={navLinkClass("/dashboard/keys")}>
            <Key className="w-5 h-5" />
            API Keys
          </Link>

          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-8 mb-2 px-2">
            Build
          </div>
          <Link href="/dashboard/studio" className={navLinkClass("/dashboard/studio")}>
            <Boxes className="w-5 h-5" />
            Creator Studio
          </Link>
          <Link href="/dashboard/connect" className={navLinkClass("/dashboard/connect")}>
            <TestTube2 className="w-5 h-5" />
            Connect Skills
          </Link>
          <Link href="/skills" className={navLinkClass("/skills")}>
            <Compass className="w-5 h-5" />
            Marketplace
          </Link>
          <Link href="/docs" className={navLinkClass("/docs")}>
            <BookOpen className="w-5 h-5" />
            Docs
          </Link>

          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-8 mb-2 px-2">
            Account
          </div>
          <Link href="/dashboard/billing" className={navLinkClass("/dashboard/billing")}>
            <CreditCard className="w-5 h-5" />
            Billing
          </Link>
          <Link href="/dashboard/settings" className={navLinkClass("/dashboard/settings")}>
            <Settings className="w-5 h-5" />
            Settings
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-200 space-y-2">
          {user ? (
            <div className="px-3 py-1.5 text-xs text-slate-500 truncate">
              Signed in as <span className="font-medium text-slate-700">{user.email}</span>
            </div>
          ) : (
            <Link
              href="/signin"
              className="block px-3 py-1.5 text-xs font-medium text-blue-600 hover:underline"
            >
              Sign in with your account →
            </Link>
          )}
          <button
            onClick={handleSignOut}
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-slate-600 hover:bg-red-50 hover:text-red-600 font-medium transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}
