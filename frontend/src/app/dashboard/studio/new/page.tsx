"use client";

import { useState } from "react";
import { ArrowRight, ShieldCheck, CheckCircle2, Lock, Code2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { API_BASE_URL } from "@/lib/api";

export default function CreateSkillPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    id: "",
    title: "",
    description: "",
    pricePerCall: "0.01",
    systemPrompt: "You are an expert Solana auditor...",
    toolDefinitions: '{\n  "name": "audit",\n  "description": "Run audit"\n}'
  });

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/skills`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      if (res.ok) {
        router.push("/dashboard/studio");
      } else {
        alert("Failed to create skill.");
        setIsSubmitting(false);
      }
    } catch (e) {
      console.error(e);
      alert("Error connecting to backend.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Create New Skill</h1>
        <p className="text-slate-500 mt-1">Publish a new executable skill to the StaaS network.</p>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-4 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= s ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
              {step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
            </div>
            {s < 3 && <div className={`w-16 h-1 rounded-full ${step > s ? 'bg-blue-600' : 'bg-slate-100'}`}></div>}
          </div>
        ))}
      </div>

      {/* Form Area */}
      <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm p-8 overflow-y-auto">
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Basic Details</h2>
              <p className="text-sm text-slate-500 mb-6">Give your skill a name and set a price.</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Skill ID (Unique)</label>
                <input 
                  type="text" 
                  value={formData.id}
                  onChange={(e) => setFormData({...formData, id: e.target.value})}
                  placeholder="e.g. solana-auditor-v2"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Display Title</label>
                <input 
                  type="text" 
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                <textarea 
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Price per Execution ($)</label>
                <input 
                  type="number" 
                  step="0.01"
                  value={formData.pricePerCall}
                  onChange={(e) => setFormData({...formData, pricePerCall: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Lock className="w-5 h-5 text-emerald-500" />
                <h2 className="text-lg font-bold text-slate-900">IP Vault: System Prompt</h2>
              </div>
              <p className="text-sm text-slate-500 mb-6">This is the secret sauce. Your prompt is encrypted at rest using AES-256 and never leaves our secure sandbox.</p>
            </div>
            
            <div className="bg-[#0d1117] rounded-xl border border-slate-800 p-1">
              <div className="p-3 border-b border-slate-800 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">End-to-End Encrypted Sandbox</span>
              </div>
              <textarea 
                rows={10}
                value={formData.systemPrompt}
                onChange={(e) => setFormData({...formData, systemPrompt: e.target.value})}
                className="w-full bg-transparent text-slate-300 font-mono text-sm p-4 focus:outline-none resize-none"
                placeholder="You are an expert coding assistant..."
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Code2 className="w-5 h-5 text-blue-500" />
                <h2 className="text-lg font-bold text-slate-900">Tool JSON Schema</h2>
              </div>
              <p className="text-sm text-slate-500 mb-6">Define the input arguments your skill expects. This schema is exposed to the buyer's LLM via MCP or Langchain.</p>
            </div>
            
            <textarea 
              rows={12}
              value={formData.toolDefinitions}
              onChange={(e) => setFormData({...formData, toolDefinitions: e.target.value})}
              className="w-full bg-slate-900 text-blue-300 font-mono text-sm p-4 rounded-xl focus:outline-none border border-slate-800 resize-none shadow-inner"
            />
          </div>
        )}
      </div>

      {/* Footer Navigation */}
      <div className="mt-8 flex items-center justify-between">
        <button 
          onClick={() => setStep(Math.max(1, step - 1))}
          className={`px-6 py-2.5 font-medium text-slate-600 hover:text-slate-900 transition-colors ${step === 1 ? 'invisible' : ''}`}
        >
          Back
        </button>
        
        {step < 3 ? (
          <button 
            onClick={() => setStep(step + 1)}
            className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
          >
            Continue
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button 
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={`flex items-center gap-2 px-8 py-2.5 text-white font-medium rounded-lg transition-colors shadow-sm ${
              isSubmitting ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {isSubmitting ? 'Encrypting & Publishing...' : 'Publish Skill'}
            <ShieldCheck className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
