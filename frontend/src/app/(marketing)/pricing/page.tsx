import Link from "next/link";
import { ShieldCheck, Zap, Coins } from "lucide-react";

export default function PricingPage() {
  return (
    <div className="bg-slate-900 min-h-screen pt-32 pb-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">Simple, Transparent Pricing</h1>
          <p className="text-xl text-slate-400">Pay only for what your agents execute. Creators set their own per-execution prices.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Consumer Plan */}
          <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
            <h3 className="text-2xl font-bold mb-4">Skill Consumers</h3>
            <p className="text-slate-400 mb-6">For developers building AI agents and chatbots who need to give them tools.</p>
            <div className="text-4xl font-extrabold mb-2">$0 <span className="text-lg text-slate-500 font-normal">/ month</span></div>
            <p className="text-slate-500 mb-8">+ per-execution fee set by creator</p>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span>Access all public skills</span>
              </li>
              <li className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-emerald-400" />
                <span>Unlimited execution volume</span>
              </li>
              <li className="flex items-center gap-3">
                <Coins className="w-5 h-5 text-emerald-400" />
                <span>Pay-as-you-go billing</span>
              </li>
            </ul>
            
            <Link href="/dashboard" className="block w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-center rounded-lg font-medium transition-colors">
              Get Started for Free
            </Link>
          </div>

          {/* Creator Plan */}
          <div className="bg-gradient-to-b from-blue-900/50 to-slate-800 rounded-2xl p-8 border border-blue-500/30 relative">
            <div className="absolute top-0 right-8 transform -translate-y-1/2">
              <span className="bg-blue-600 text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">Monetize</span>
            </div>
            <h3 className="text-2xl font-bold mb-4">Skill Creators</h3>
            <p className="text-slate-400 mb-6">For developers publishing custom skills and charging for their usage.</p>
            <div className="text-4xl font-extrabold mb-2">15% <span className="text-lg text-slate-500 font-normal">platform fee</span></div>
            <p className="text-slate-500 mb-8">Keep 85% of your execution revenue</p>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-blue-400" />
                <span>Military-grade IP protection</span>
              </li>
              <li className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-blue-400" />
                <span>Isolated Docker sandboxing</span>
              </li>
              <li className="flex items-center gap-3">
                <Coins className="w-5 h-5 text-blue-400" />
                <span>Automated payouts via Stripe</span>
              </li>
            </ul>
            
            <Link href="/dashboard/studio" className="block w-full py-3 px-4 bg-white text-blue-900 hover:bg-slate-100 text-center rounded-lg font-medium transition-colors">
              Start Publishing
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
