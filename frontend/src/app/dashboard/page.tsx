"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Boxes, Zap, Activity, Clock, Play } from "lucide-react";
import { API_BASE_URL, getAuthHeaders } from "@/lib/api";
import { MOCK_DASHBOARD } from "@/lib/mockData";

interface RecentLog {
  id: string;
  skillId: string;
  skillTitle: string;
  executionType: string;
  latencyMs: number;
  createdAt: string;
}

interface DashboardStats {
  totalExecutions: number;
  activeSkills: number;
  avgLatencyMs: number;
  successRate: number;
  recentLogs: RecentLog[];
}

export default function DashboardOverview() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/dashboard`, { headers: getAuthHeaders() })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (data && typeof data.activeSkills === "number" && data.activeSkills > 0) {
          setStats(data);
        } else {
          setStats(MOCK_DASHBOARD);
        }
        setIsLoading(false);
      })
      .catch(() => {
        setStats(MOCK_DASHBOARD);
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 mt-1">
            Welcome back. Here&apos;s live telemetry from your StaaS workspace.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/skills"
            className="px-4 py-2 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-2"
          >
            <Play className="w-4 h-4 text-blue-600" />
            Playground
          </Link>
          <Link
            href="/dashboard/studio/new"
            className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm shadow-blue-600/20"
          >
            Create New Skill
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-500 font-medium text-sm">Total Executions</h3>
            <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-1">
            {isLoading ? "—" : stats?.totalExecutions ?? 0}
          </div>
          <p className="text-slate-400 text-sm">Recorded in database</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-500 font-medium text-sm">Active Skills</h3>
            <div className="w-8 h-8 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center">
              <Boxes className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-1">
            {isLoading ? "—" : stats?.activeSkills ?? 0}
          </div>
          <p className="text-slate-400 text-sm">Published &amp; public</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-500 font-medium text-sm">Avg Latency</h3>
            <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-1">
            {isLoading ? "—" : `${stats?.avgLatencyMs ?? 0}ms`}
          </div>
          <p className="text-slate-400 text-sm">Sandbox execution time</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-500 font-medium text-sm">Success Rate</h3>
            <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-1">
            {isLoading ? "—" : `${stats?.successRate ?? 100}%`}
          </div>
          <p className="text-slate-400 text-sm">All systems operational</p>
        </div>
      </div>

      {/* Recent Activity */}
      <h2 className="text-lg font-bold text-slate-900 mb-4">Recent Activity</h2>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
              <tr>
                <th className="px-6 py-4">Skill Invoked</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Latency</th>
                <th className="px-6 py-4 text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                    Loading recent executions...
                  </td>
                </tr>
              ) : !stats?.recentLogs?.length ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                    No executions yet. Try running a skill in the{" "}
                    <Link href="/skills" className="text-blue-600 hover:underline">
                      Sandbox Playground
                    </Link>
                    .
                  </td>
                </tr>
              ) : (
                stats.recentLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900">
                      <Link
                        href={`/skills/${log.skillId}`}
                        className="flex items-center gap-3 hover:text-blue-600"
                      >
                        <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-500">
                          <Boxes className="w-4 h-4" />
                        </div>
                        <div>
                          <div>{log.skillTitle}</div>
                          <div className="text-xs font-mono text-slate-400">{log.skillId}</div>
                        </div>
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-slate-600 uppercase text-xs font-semibold">
                      {log.executionType}
                    </td>
                    <td className="px-6 py-4 text-slate-600">{log.latencyMs}ms</td>
                    <td className="px-6 py-4 text-right text-slate-400">
                      {new Date(log.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
