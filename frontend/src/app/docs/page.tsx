import Link from "next/link";
import { Terminal, Shield, Code2, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      <main className="max-w-4xl mx-auto px-6 py-14 space-y-12">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
            StaaS Developer Documentation
          </h1>
          <p className="text-lg text-slate-600">
            Everything you need to publish, execute, and connect isolated AI agent skills.
          </p>
        </div>

        <section id="quickstart" className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-blue-600 font-bold text-lg">
            <Terminal className="w-5 h-5" />
            <h2>1. Quick Start</h2>
          </div>
          <p className="text-sm text-slate-600">
            Sign in to get your API key, or use the seeded development key <code className="px-1.5 py-0.5 bg-slate-100 rounded text-slate-800">staas_dev_key</code> to call any public skill.
          </p>
          <pre className="bg-[#0d1117] text-slate-300 text-xs font-mono p-4 rounded-xl overflow-x-auto">
            <code>{`curl -X POST http://localhost:8080/api/execute \\
  -H "Content-Type: application/json" \\
  -H "x-api-key: staas_dev_key" \\
  -d '{
    "skillId": "solana-audit",
    "prompt": "Audit this Anchor program for signer checks"
  }'`}</code>
          </pre>
        </section>

        <section id="sdk" className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-blue-600 font-bold text-lg">
            <Code2 className="w-5 h-5" />
            <h2>2. @staas/sdk Usage &amp; LangChain Integration</h2>
          </div>
          <p className="text-sm text-slate-600">
            The <code className="px-1.5 py-0.5 bg-slate-100 rounded text-slate-800">@staas/sdk</code> package provides direct skill execution, skill discovery, and automatic LangChain <code className="px-1.5 py-0.5 bg-slate-100 rounded text-slate-800">DynamicStructuredTool</code> generation from each skill&apos;s JSON schema.
          </p>
          <pre className="bg-[#0d1117] text-slate-300 text-xs font-mono p-4 rounded-xl overflow-x-auto">
            <code>{`import { StaaS } from "@staas/sdk";

const staas = new StaaS({
  apiKey: process.env.STAAS_API_KEY || "staas_dev_key",
  baseUrl: "http://localhost:8080"
});

// 1. List public skills
const skills = await staas.listSkills();

// 2. Execute a skill directly
const result = await staas.execute("solana-audit", {
  prompt: "Check for missing signer checks"
});

// 3. Or bind as LangChain tools
const tools = await staas.getLangchainTools(["solana-audit", "mysten-sui-sdk"]);`}</code>
          </pre>
          <p className="text-sm text-slate-600">
            To build the SDK and run the local sandbox verification script:
          </p>
          <pre className="bg-[#0d1117] text-emerald-300 text-xs font-mono p-4 rounded-xl overflow-x-auto">
            <code>{`npm --workspace sdk run build
node sandbox/test-sdk.js`}</code>
          </pre>
          <p className="text-sm text-slate-600">
            You can also copy ready-to-paste MCP &amp; LangChain snippets from{" "}
            <Link href="/dashboard/connect" className="text-blue-600 hover:underline">
              Connect Skills
            </Link>.
          </p>
        </section>

        <section id="security" className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-emerald-600 font-bold text-lg">
            <Shield className="w-5 h-5" />
            <h2>3. IP Vault &amp; Security</h2>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            Creator system prompts are encrypted at rest with AES-256-CBC before being stored in SQLite/Prisma. Public skill listings never expose the encrypted prompt; decryption only occurs inside the execution route before invoking the isolated runner.
          </p>
          <div className="pt-2">
            <Link
              href="/skills"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Try a skill in the Playground
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
