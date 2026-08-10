import { CreditCard, Download, ExternalLink, Zap } from "lucide-react";

export default function BillingPage() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Billing & Usage</h1>
        <p className="text-slate-500 mt-1">Manage your payment methods and view your execution history.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Current Usage */}
        <div className="md:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Current Month Usage</h2>
              <p className="text-sm text-slate-500">Oct 1 - Oct 31, 2026</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-extrabold text-slate-900">$284.10</div>
              <p className="text-sm text-slate-500">Estimated total</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm font-medium mb-2">
                <span className="text-slate-700">Developer Pro Plan</span>
                <span className="text-slate-900">$49.00</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm font-medium mb-2">
                <span className="text-slate-700">Execution Overage (11,755 execs)</span>
                <span className="text-slate-900">$235.10</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-4">Payment Method</h2>
            <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="w-10 h-6 bg-slate-200 rounded flex items-center justify-center">
                <CreditCard className="w-4 h-4 text-slate-500" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-slate-900">•••• 4242</div>
                <div className="text-xs text-slate-500">Expires 12/28</div>
              </div>
            </div>
          </div>
          <button className="mt-6 w-full px-4 py-2 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors">
            Update Method
          </button>
        </div>
      </div>

      {/* Invoice History */}
      <h2 className="text-lg font-bold text-slate-900 mb-4">Invoice History</h2>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
            <tr>
              <th className="px-6 py-4">INVOICE</th>
              <th className="px-6 py-4">STATUS</th>
              <th className="px-6 py-4">AMOUNT</th>
              <th className="px-6 py-4">DATE</th>
              <th className="px-6 py-4 text-right">DOWNLOAD</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[
              { id: 'INV-2026-009', status: 'Paid', amount: '$312.45', date: 'Sep 1, 2026' },
              { id: 'INV-2026-008', status: 'Paid', amount: '$289.00', date: 'Aug 1, 2026' },
              { id: 'INV-2026-007', status: 'Paid', amount: '$145.20', date: 'Jul 1, 2026' },
            ].map((invoice, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-slate-400" />
                  {invoice.id}
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-600">
                    {invoice.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-900 font-medium">{invoice.amount}</td>
                <td className="px-6 py-4 text-slate-500">{invoice.date}</td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors">
                    <Download className="w-4 h-4" />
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
