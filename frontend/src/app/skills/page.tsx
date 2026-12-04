"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Boxes, Search, ArrowRight, Play, Zap, Copy, CheckCircle2 } from "lucide-react";
import { API_BASE_URL } from "@/lib/api";
import { MOCK_SKILLS } from "@/lib/mockData";
import Navbar from "@/components/Navbar";

interface SkillItem {
  id: string;
  title: string;
  description: string | null;
  createdAt: string;
  _count?: { executionLogs: number };
}

export default function SkillsDirectoryPage() {
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"popular" | "newest" | "name">("popular");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/skills`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        setSkills(Array.isArray(data) && data.length > 0 ? data : MOCK_SKILLS);
        setIsLoading(false);
      })
      .catch(() => {
        setSkills(MOCK_SKILLS);
        setIsLoading(false);
      });
  }, []);

  const handleCopyId = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const filteredAndSorted = useMemo(() => {
    const q = search.toLowerCase();
    const list = skills.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        (s.description || "").toLowerCase().includes(q)
    );

    return list.sort((a, b) => {
      if (sortBy === "popular") {
        return (b._count?.executionLogs ?? 0) - (a._count?.executionLogs ?? 0);
      }
      if (sortBy === "name") {
        return a.title.localeCompare(b.title);
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [skills, search, sortBy]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold uppercase tracking-wide mb-3">
              <Zap className="w-3.5 h-3.5" />
              Skill Directory
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
              Executable Agent Skills
            </h1>
            <p className="text-slate-600 mt-2">
              Browse, test in the live sandbox playground, and connect skills to your AI agents.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search skills..."
                className="pl-9 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 w-64"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "popular" | "newest" | "name")}
              className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
            >
              <option value="popular">Most Popular</option>
              <option value="newest">Newest</option>
              <option value="name">Name (A-Z)</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-20 text-slate-500">Loading skills...</div>
        ) : filteredAndSorted.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 text-slate-500">
            No skills match your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSorted.map((skill) => (
              <Link
                key={skill.id}
                href={`/skills/${skill.id}`}
                className="bg-white rounded-2xl border border-slate-200 p-6 hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                      <Boxes className="w-5 h-5" />
                    </div>
                    <button
                      type="button"
                      onClick={(e) => handleCopyId(e, skill.id)}
                      title="Copy skill ID"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
                    >
                      {copiedId === skill.id ? (
                        <>
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          {skill.id}
                        </>
                      )}
                    </button>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2">
                    {skill.title}
                  </h2>
                  <p className="text-sm text-slate-600 line-clamp-2">
                    {skill.description || "Executable sandboxed skill ready for AI agent integration."}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-sm">
                  <span className="text-slate-500 flex items-center gap-1.5">
                    <Play className="w-3.5 h-3.5 text-emerald-500" />
                    {skill._count?.executionLogs ?? 0} runs
                  </span>
                  <span className="text-blue-600 font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    Open Playground
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
