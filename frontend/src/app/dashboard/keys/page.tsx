import { Key, Copy, MoreHorizontal, Plus, AlertCircle } from "lucide-react";

export default function ApiKeysPage() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">API Keys</h1>
          <p className="text-slate-500 mt-1">Manage the API keys used to authenticate your agents with StaaS.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm shadow-blue-600/20">
          <Plus className="w-4 h-4" />
          Create new secret key
        </button>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-8 flex gap-3 text-blue-800">
        <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-600" />
        <div className="text-sm">
          <p className="font-semibold mb-1">Keep your keys secure</p>
          <p className="text-blue-700">Do not share your API key in publicly accessible areas such as GitHub, client-side code, and so forth.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
            <tr>
              <th className="px-6 py-4">NAME</th>
              <th className="px-6 py-4">SECRET KEY</th>
              <th className="px-6 py-4">CREATED</th>
              <th className="px-6 py-4">LAST USED</th>
              <th className="px-6 py-4 text-right">ACTIONS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[
              { name: 'Production Agent', key: 'staas_live_8f9...3b2', created: 'Oct 12, 2026', lastUsed: '2 mins ago' },
              { name: 'Local Testing', key: 'staas_test_1c4...9a1', created: 'Oct 10, 2026', lastUsed: '1 hour ago' },
            ].map((apiKey, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors group">
                <td className="px-6 py-4 font-medium text-slate-900">{apiKey.name}</td>
                <td className="px-6 py-4 font-mono text-slate-600 flex items-center gap-2">
                  {apiKey.key}
                  <button className="text-slate-400 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </td>
                <td className="px-6 py-4 text-slate-500">{apiKey.created}</td>
                <td className="px-6 py-4 text-slate-500">{apiKey.lastUsed}</td>
                <td className="px-6 py-4 text-right">
                  <button className="p-1 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100 transition-colors">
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
