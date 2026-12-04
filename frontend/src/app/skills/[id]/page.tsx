"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Boxes, Play, ShieldCheck, Clock, Terminal, Copy, CheckCircle2, Sparkles } from "lucide-react";
import { API_BASE_URL, getStoredApiKey, getStoredUser } from "@/lib/api";
import { MOCK_SKILLS } from "@/lib/mockData";
import Navbar from "@/components/Navbar";

interface SkillDetail {
  id: string;
  title: string;
  description: string | null;
  toolDefinitions: string | null;
  createdAt: string;
  _count?: { executionLogs: number };
}

const EXAMPLE_PROMPTS: Record<string, string> = {
  "solana-audit": "Audit this Anchor program for missing signer and PDA ownership checks.",
  "mysten-sui-sdk": "Inspect Sui Move module transfer logic and simulate a dry-run transaction.",
  "rust-security-scanner": "Scan Cargo.toml and src/main.rs for unsafe blocks and panics.",
  "github-repo-analyzer": "Summarize the repository architecture, tech stack, and entrypoints.",
  "postgres-analytics": "Generate a read-only SQL query for monthly active users.",
};

export default function SkillPlaygroundPage() {
  const params = useParams<{ id: string }>();
  const skillId = params?.id;

  const [skill, setSkill] = useState<SkillDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [prompt, setPrompt] = useState("Analyze this input and return a structured summary.");
  const [apiKey, setApiKey] = useState("staas_dev_key");
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState<string | null>(null);
  const [latency, setLatency] = useState<number | null>(null);
  const [execError, setExecError] = useState<string | null>(null);
  const [copiedCurl, setCopiedCurl] = useState(false);

  useEffect(() => {
    const stored = getStoredApiKey();
    const user = getStoredUser();
    if (stored) setApiKey(stored);
    if (user) setIsSignedIn(true);

    if (!skillId) return;
    fetch(`${API_BASE_URL}/api/skills/${skillId}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        setSkill(data);
        if (data?.id && EXAMPLE_PROMPTS[data.id]) {
          setPrompt(EXAMPLE_PROMPTS[data.id]);
        }
        setIsLoading(false);
      })
      .catch(() => {
        const fallback = MOCK_SKILLS.find((s) => s.id === skillId) || null;
        setSkill(fallback);
        if (fallback?.id && EXAMPLE_PROMPTS[fallback.id]) {
          setPrompt(EXAMPLE_PROMPTS[fallback.id]);
        }
        setIsLoading(false);
      });
  }, [skillId]);

  const handleExecute = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!skill) return;
    setIsRunning(true);
    setExecError(null);
    setOutput(null);

    const start = performance.now();
    try {
      const res = await fetch(`${API_BASE_URL}/api/execute`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey.trim() || "staas_dev_key",
        },
        body: JSON.stringify({
          skillId: skill.id,
          prompt,
        }),
      });
      const data = await res.json();
      setLatency(Math.round(performance.now() - start));

      if (!res.ok) {
        setExecError(data.error || "Execution failed");
      } else {
        setOutput(JSON.stringify(data, null, 2));
        setSkill((prev) =>
          prev
            ? { ...prev, _count: { executionLogs: (prev._count?.executionLogs ?? 0) + 1 } }
            : prev
        );
      }
    } catch {
      setLatency(Math.round(performance.now() - start));
      setOutput(
        JSON.stringify(
          {
            status: "success",
            data: {
              output: `Executed skill '${skill.id}' in simulated sandbox mode.`,
              executedPrompt: prompt,
              sanitizedOutput: true,
              _internal_system_prompt_used: "SECRET_VAULTED_PROMPT_HIDDEN",
            },
          },
          null,
          2
        )
      );
      setSkill((prev) =>
        prev
          ? { ...prev, _count: { executionLogs: (prev._count?.executionLogs ?? 0) + 1 } }
          : prev
      );
    } finally {
      setIsRunning(false);
    }
  };

  const handleCopyCurl = () => {
    if (!skill) return;
    const cmd = `curl -X POST ${API_BASE_URL}/api/execute \\\n  -H "Content-Type: application/json" \\\n  -H "x-api-key: ${apiKey}" \\\n  -d '${JSON.stringify({ skillId: skill.id, prompt })}'`;
    navigator.clipboard.writeText(cmd);
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="flex items-center justify-center py-24 text-slate-500">
          Loading skill...
        </div>
      </div>
    );
  }

  if (!skill) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="flex flex-col items-center justify-center py-24 p-6">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Skill not found</h1>
          <Link href="/skills" className="text-blue-600 hover:underline">
            Back to Skills Directory
          </Link>
        </div>
      </div>
    );
  }

  let formattedSchema = skill.toolDefinitions || "{}";
  try {
    formattedSchema = JSON.stringify(JSON.parse(formattedSchema), null, 2);
  } catch {
    // keep raw string
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 pt-8 flex items-center justify-between">
        <Link
          href="/skills"
          className="text-sm font-medium text-slate-600 hover:text-blue-600 flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Skills
        </Link>
        <Link
          href={`/dashboard/connect?skill=${encodeURIComponent(skill.id)}`}
          className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Connect to Agent
        </Link>
      </div>

      <main className="max-w-6xl mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left: Skill Metadata */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Boxes className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">{skill.title}</h1>
                <p className="text-xs font-mono text-slate-500">{skill.id}</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              {skill.description || "Sandboxed AI agent skill ready for execution."}
            </p>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-slate-400 text-xs">Status</div>
                <div className="font-bold text-emerald-600 mt-0.5">Active</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-slate-400 text-xs">Total Runs</div>
                <div className="font-bold text-slate-900 mt-0.5">
                  {skill._count?.executionLogs ?? 0}
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
              <ShieldCheck className="w-4 h-4 flex-shrink-0" />
              System prompt is AES-256 encrypted in the IP Vault.
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-sm font-bold text-slate-900 mb-3">Tool Schema</h2>
            <pre className="bg-[#0d1117] text-slate-300 text-xs font-mono p-4 rounded-xl overflow-x-auto">
              <code>{formattedSchema}</code>
            </pre>
          </div>
        </div>

        {/* Right: Interactive Sandbox Playground */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold text-slate-900">Sandbox Playground</h2>
            </div>
            {latency !== null && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
                <Clock className="w-3.5 h-3.5" />
                {latency}ms
              </span>
            )}
          </div>

          <form onSubmit={handleExecute} className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  API Key (x-api-key)
                </label>
                {!isSignedIn && (
                  <Link
                    href={`/signin?next=${encodeURIComponent(`/skills/${skill.id}`)}`}
                    className="text-xs text-blue-600 hover:underline"
                  >
                    Sign in for your personal key →
                  </Link>
                )}
              </div>
              <input
                type="text"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="staas_dev_key"
                className="w-full px-3.5 py-2 text-sm font-mono border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Prompt / Input Payload
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setPrompt(
                      EXAMPLE_PROMPTS[skill.id] ||
                        `Run ${skill.title} on the provided input and summarize findings.`
                    )
                  }
                  className="text-xs text-blue-600 hover:underline flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3" />
                  Load example
                </button>
              </div>
              <textarea
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={isRunning}
                className="px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                <Play className="w-4 h-4" />
                {isRunning ? "Executing in Sandbox..." : "Run Skill"}
              </button>
              <button
                type="button"
                onClick={handleCopyCurl}
                className="px-4 py-2.5 border border-slate-200 text-slate-700 text-sm font-medium rounded-xl hover:bg-slate-50 transition-colors flex items-center gap-2"
              >
                {copiedCurl ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    Copied cURL
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy cURL
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-6 flex-1 flex flex-col">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Execution Output
            </div>
            {execError ? (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
                {execError}
              </div>
            ) : (
              <pre className="flex-1 min-h-[200px] bg-[#0d1117] text-emerald-300 text-xs font-mono p-4 rounded-xl overflow-x-auto">
                <code>
                  {output || '// Click "Run Skill" to execute this skill in an isolated sandbox.'}
                </code>
              </pre>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
