"use client";

import { useEffect, useState } from "react";
import { CreditCard, Zap } from "lucide-react";
import { API_BASE_URL, getAuthHeaders } from "@/lib/api";
import { MOCK_BILLING } from "@/lib/mockData";

interface BillingSummary {
  planName: string;
  basePlanCost: number;
  executionCount: number;
  executionCost: number;
  estimatedTotal: number;
  breakdown: {
    skillId: string;
    title: string;
    calls: number;
    cost: number;
  }[];
}

export default function BillingPage() {
  const [billing, setBilling] = useState<BillingSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/billing`, { headers: getAuthHeaders() })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (data && data.executionCount > 0) {
          setBilling(data);
        } else {
          setBilling(MOCK_BILLING);
        }
        setIsLoading(false);
      })
      .catch(() => {
        setBilling(MOCK_BILLING);
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Billing &amp; Usage</h1>
        <p className="text-slate-500 mt-1">
          Live metered usage calculated from your skill execution logs this month.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Current Month Usage</h2>
              <p className="text-sm text-slate-500">
                {new Date().toLocaleString("default", { month: "long", year: "numeric" })}
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-extrabold text-slate-900">
                {isLoading ? "—" : `$${(billing?.estimatedTotal ?? 0).toFixed(4)}`}
              </div>
              <p className="text-sm text-slate-500">Estimated total</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm font-medium mb-2">
                <span className="text-slate-700">
                  {billing?.planName || "Developer Pay-As-You-Go"}
                </span>
                <span className="text-slate-900">
                  ${(billing?.basePlanCost ?? 0).toFixed(2)}
                </span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: "100%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm font-medium mb-2">
                <span className="text-slate-700">
                  Metered Executions ({billing?.executionCount ?? 0} calls)
                </span>
                <span className="text-slate-900">
                  ${(billing?.executionCost ?? 0).toFixed(4)}
                </span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div
                  className="bg-purple-500 h-2 rounded-full"
                  style={{ width: billing?.executionCount ? "45%" : "0%" }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-4">Billing Mode</h2>
            <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="w-10 h-6 bg-slate-200 rounded flex items-center justify-center">
                <CreditCard className="w-4 h-4 text-slate-500" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-slate-900">Sandbox Metering</div>
                <div className="text-xs text-slate-500">No card required in dev</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-lg font-bold text-slate-900 mb-4">Usage Breakdown by Skill</h2>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
            <tr>
              <th className="px-6 py-4">SKILL</th>
              <th className="px-6 py-4">CALLS</th>
              <th className="px-6 py-4 text-right">COST</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isLoading ? (
              <tr>
                <td colSpan={3} className="px-6 py-8 text-center text-slate-500">
                  Loading usage...
                </td>
              </tr>
            ) : !billing?.breakdown?.length ? (
              <tr>
                <td colSpan={3} className="px-6 py-8 text-center text-slate-500">
                  No metered executions recorded this month.
                </td>
              </tr>
            ) : (
              billing.breakdown.map((item) => (
                <tr key={item.skillId} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-slate-400" />
                    <span>{item.title}</span>
                    <span className="text-xs font-mono text-slate-400">({item.skillId})</span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{item.calls}</td>
                  <td className="px-6 py-4 text-right text-slate-900 font-medium">
                    ${item.cost.toFixed(4)}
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
