"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus, Boxes, Search, Play, Trash2, TestTube2 } from "lucide-react";
import Link from "next/link";
import { API_BASE_URL } from "@/lib/api";
import { MOCK_SKILLS } from "@/lib/mockData";

interface StudioSkill {
  id: string;
  title: string;
  pricePerCall: string | number;
  createdAt: string;
  _count?: { executionLogs: number };
}

export default function CreatorStudioPage() {
  const [skills, setSkills] = useState<StudioSkill[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"recent" | "usage" | "price">("recent");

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

  const handleDelete = async (id: string) => {
    if (!confirm(`Delete skill "${id}"?`)) return;
    const res = await fetch(`${API_BASE_URL}/api/skills/${id}`, { method: "DELETE" });
    if (res.ok) {
      setSkills((prev) => prev.filter((s) => s.id !== id));
    }
  };

  const filteredAndSorted = useMemo(() => {
    const q = search.toLowerCase();
    const list = skills.filter(
      (s) => s.title.toLowerCase().includes(q) || s.id.toLowerCase().includes(q)
    );
    return list.sort((a, b) => {
      if (sortBy === "usage") {
        return (b._count?.executionLogs ?? 0) - (a._count?.executionLogs ?? 0);
      }
      if (sortBy === "price") {
        return Number(b.pricePerCall || 0) - Number(a.pricePerCall || 0);
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [skills, search, sortBy]);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Creator Studio</h1>
          <p className="text-slate-500 mt-1">Publish and monetize executable agentic skills.</p>
        </div>
        <Link
          href="/dashboard/studio/new"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm shadow-blue-600/20"
        >
          <Plus className="w-4 h-4" />
          Create New Skill
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search skills..."
              className="pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 w-64 transition-shadow"
            />
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <span>Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "recent" | "usage" | "price")}
              className="border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-blue-500 bg-white cursor-pointer"
            >
              <option value="recent">Recently Updated</option>
              <option value="usage">Most Used</option>
              <option value="price">Highest Price</option>
            </select>
          </div>
        </div>

        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
            <tr>
              <th className="px-6 py-4">SKILL NAME</th>
              <th className="px-6 py-4">STATUS</th>
              <th className="px-6 py-4">PRICING</th>
              <th className="px-6 py-4">TOTAL USAGE</th>
              <th className="px-6 py-4 text-right">ACTIONS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isLoading ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                  Loading skills...
                </td>
              </tr>
            ) : filteredAndSorted.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                  No skills found.
                </td>
              </tr>
            ) : (
              filteredAndSorted.map((skill) => (
                <tr key={skill.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0">
                        <Boxes className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-medium text-slate-900">{skill.title}</div>
                        <div className="text-slate-500 font-mono text-xs">{skill.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-600 border border-emerald-200">
                      Active
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    ${parseFloat(String(skill.pricePerCall || 0)).toFixed(4)} / exec
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {skill._count?.executionLogs ?? 0}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <Link
                        href={`/skills/${skill.id}`}
                        title="Test in Playground"
                        className="p-2 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                      >
                        <Play className="w-4 h-4" />
                      </Link>
                      <Link
                        href={`/dashboard/connect?skill=${encodeURIComponent(skill.id)}`}
                        title="Connect Skill"
                        className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
                      >
                        <TestTube2 className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => handleDelete(skill.id)}
                        title="Delete Skill"
                        className="p-2 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
