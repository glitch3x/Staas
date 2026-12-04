"use client";

import { useEffect, useState } from "react";
import { Copy, CheckCircle2, Plus, AlertCircle, Trash2 } from "lucide-react";
import { API_BASE_URL, getAuthHeaders } from "@/lib/api";
import { MOCK_KEYS } from "@/lib/mockData";

interface ApiKeyItem {
  id: string;
  name: string | null;
  keyHash: string;
  createdAt: string;
}

export default function ApiKeysPage() {
  const [keys, setKeys] = useState<ApiKeyItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newKeyName, setNewKeyName] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const loadKeys = () => {
    fetch(`${API_BASE_URL}/api/keys`, { headers: getAuthHeaders() })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        setKeys(Array.isArray(data) && data.length > 0 ? data : MOCK_KEYS);
        setIsLoading(false);
      })
      .catch(() => {
        setKeys(MOCK_KEYS);
        setIsLoading(false);
      });
  };

  useEffect(() => {
    loadKeys();
  }, []);

  const handleCopy = (id: string, keyHash: string) => {
    navigator.clipboard.writeText(keyHash);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/keys`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ name: newKeyName || "Secret Key" }),
      });
      if (res.ok) {
        const created = await res.json();
        setKeys((prev) => [created, ...prev]);
        setNewKeyName("");
        setShowCreate(false);
      }
    } finally {
      setIsCreating(false);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`${API_BASE_URL}/api/keys/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    if (res.ok) {
      setKeys((prev) => prev.filter((k) => k.id !== id));
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">API Keys</h1>
          <p className="text-slate-500 mt-1">
            Manage the API keys used to authenticate your agents with StaaS.
          </p>
        </div>
        <button
          onClick={() => setShowCreate((v) => !v)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm shadow-blue-600/20"
        >
          <Plus className="w-4 h-4" />
          Create new secret key
        </button>
      </div>

      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="mb-6 bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-3 shadow-sm"
        >
          <input
            type="text"
            value={newKeyName}
            onChange={(e) => setNewKeyName(e.target.value)}
            placeholder="Key name (e.g. Production Agent)"
            className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            disabled={isCreating}
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {isCreating ? "Creating..." : "Create Key"}
          </button>
          <button
            type="button"
            onClick={() => setShowCreate(false)}
            className="px-3 py-2 text-sm text-slate-600 hover:text-slate-900"
          >
            Cancel
          </button>
        </form>
      )}

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-8 flex gap-3 text-blue-800">
        <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-600" />
        <div className="text-sm">
          <p className="font-semibold mb-1">Keep your keys secure</p>
          <p className="text-blue-700">
            Do not share your API key in publicly accessible areas such as GitHub or client-side code.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
            <tr>
              <th className="px-6 py-4">NAME</th>
              <th className="px-6 py-4">SECRET KEY</th>
              <th className="px-6 py-4">CREATED</th>
              <th className="px-6 py-4 text-right">ACTIONS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isLoading ? (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                  Loading API keys...
                </td>
              </tr>
            ) : keys.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                  No API keys found. Create one above.
                </td>
              </tr>
            ) : (
              keys.map((apiKey) => (
                <tr key={apiKey.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4 font-medium text-slate-900">
                    {apiKey.name || "Secret Key"}
                  </td>
                  <td className="px-6 py-4 font-mono text-slate-600 flex items-center gap-2">
                    <span>{apiKey.keyHash}</span>
                    <button
                      onClick={() => handleCopy(apiKey.id, apiKey.keyHash)}
                      title="Copy API key"
                      className="text-slate-400 hover:text-slate-700 transition-colors"
                    >
                      {copiedId === apiKey.id ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {new Date(apiKey.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleDelete(apiKey.id)}
                      title="Revoke key"
                      className="p-1.5 text-slate-400 hover:text-red-600 rounded-md hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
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
