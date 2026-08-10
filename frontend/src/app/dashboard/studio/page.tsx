"use client";

import { useEffect, useState } from "react";
import { Plus, Boxes, Search, MoreHorizontal } from "lucide-react";
import Link from "next/link";

export default function CreatorStudioPage() {
  const [skills, setSkills] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/api/skills")
      .then(res => res.json())
      .then(data => {
        setSkills(data);
        setIsLoading(false);
      })
      .catch(e => {
        console.error("Failed to fetch skills", e);
        setIsLoading(false);
      });
  }, []);
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Creator Studio</h1>
          <p className="text-slate-500 mt-1">Publish and monetize executable agentic skills.</p>
        </div>
        <Link href="/dashboard/studio/new" className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm shadow-blue-600/20">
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
              placeholder="Search skills..." 
              className="pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 w-64 transition-shadow"
            />
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <span>Sort by:</span>
            <select className="border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-blue-500 bg-white cursor-pointer">
              <option>Recently Updated</option>
              <option>Most Used</option>
              <option>Highest Revenue</option>
            </select>
          </div>
        </div>

        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
            <tr>
              <th className="px-6 py-4">SKILL NAME</th>
              <th className="px-6 py-4">STATUS</th>
              <th className="px-6 py-4">PRICING</th>
              <th className="px-6 py-4">30D USAGE</th>
              <th className="px-6 py-4 text-right">ACTIONS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isLoading ? (
              <tr><td colSpan={5} className="px-6 py-8 text-center text-slate-500">Loading skills...</td></tr>
            ) : skills.length === 0 ? (
              <tr><td colSpan={5} className="px-6 py-8 text-center text-slate-500">No skills published yet.</td></tr>
            ) : skills.map((skill, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors group">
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
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-600 border border-emerald-200`}>
                    Active
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-600">${parseFloat(skill.pricePerCall).toFixed(4)} / exec</td>
                <td className="px-6 py-4 text-slate-600">0</td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
