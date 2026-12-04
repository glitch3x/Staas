"use client";

import { useEffect, useState } from "react";
import { Copy, CheckCircle2 } from "lucide-react";
import { API_BASE_URL, getStoredApiKey } from "@/lib/api";
import { MOCK_SKILLS } from "@/lib/mockData";

interface SkillOption {
  id: string;
  title: string;
}

export default function ConnectPage() {
  const [skills, setSkills] = useState<SkillOption[]>([]);
  const [skillId, setSkillId] = useState("solana-audit");
  const [apiKey, setApiKey] = useState("YOUR_API_KEY_HERE");
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("mcp");

  useEffect(() => {
    const storedKey = getStoredApiKey();
    if (storedKey) setApiKey(storedKey);

    const params = new URLSearchParams(window.location.search);
    const paramSkill = params.get("skill");
    if (paramSkill) setSkillId(paramSkill);

    fetch(`${API_BASE_URL}/api/skills`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        const list = Array.isArray(data) && data.length > 0 ? data : MOCK_SKILLS;
        setSkills(list);
        if (!paramSkill && !list.some((s: SkillOption) => s.id === "solana-audit")) {
          setSkillId(list[0].id);
        }
      })
      .catch(() => {
        setSkills(MOCK_SKILLS);
      });
  }, []);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const snippets: Record<string, { title: string; code: string }> = {
    mcp: {
      title: "Model Context Protocol (Cursor/Claude)",
      code: `{
  "mcpServers": {
    "staas-${skillId}": {
      "command": "npx",
      "args": ["-y", "@staas/mcp-server", "--skill", "${skillId}"],
      "env": {
        "STAAS_API_KEY": "${apiKey}"
      }
    }
  }
}`,
    },
    langchain: {
      title: "LangChain (Node.js)",
      code: `import { ChatOpenAI } from "@langchain/openai";
import { StaaS } from "@staas/sdk";

const staas = new StaaS({ apiKey: "${apiKey}" });
const tools = await staas.getLangchainTools(["${skillId}"]);

const llm = new ChatOpenAI({ modelName: "gpt-4" });
const llmWithTools = llm.bindTools(tools);

const result = await llmWithTools.invoke("Run ${skillId} on my input.");`,
    },
    curl: {
      title: "Raw HTTP (cURL)",
      code: `curl -X POST ${API_BASE_URL}/api/execute \\
  -H "Content-Type: application/json" \\
  -H "x-api-key: ${apiKey}" \\
  -d '{
    "skillId": "${skillId}",
    "prompt": "Analyze this input"
  }'`,
    },
  };

  return (
    <div className="h-full flex flex-col p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Connect Skills</h1>
          <p className="text-slate-500 mt-1">
            Export your skills directly into your AI agents and chat apps.
          </p>
        </div>
        <select
          value={skillId}
          onChange={(e) => setSkillId(e.target.value)}
          className="border border-slate-200 rounded-lg px-4 py-2 text-sm font-medium focus:outline-none focus:border-blue-500 bg-white cursor-pointer shadow-sm"
        >
          {skills.length === 0 ? (
            <option value={skillId}>{skillId}</option>
          ) : (
            skills.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title} ({s.id})
              </option>
            ))
          )}
        </select>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="border-b border-slate-200 bg-slate-50 flex overflow-x-auto">
          {Object.entries(snippets).map(([key, data]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === key
                  ? "border-blue-600 text-blue-600 bg-white"
                  : "border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-100/50"
              }`}
            >
              {data.title}
            </button>
          ))}
        </div>

        <div className="p-6 bg-[#0d1117] relative group">
          <button
            onClick={() => handleCopy(snippets[activeTab].code)}
            className="absolute top-4 right-4 p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors border border-slate-700"
          >
            {copied ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            ) : (
              <Copy className="w-5 h-5" />
            )}
          </button>

          <pre className="font-mono text-sm text-slate-300 overflow-x-auto pb-4">
            <code>{snippets[activeTab].code}</code>
          </pre>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 border border-blue-100 rounded-xl p-6 text-blue-900">
        <h3 className="font-bold mb-2">How it works</h3>
        <p className="text-blue-800 text-sm">
          When your agent framework receives this configuration, it routes tool calls for{" "}
          <strong>{skillId}</strong> directly to your StaaS execution endpoint with your encrypted
          system prompt kept private in the vault.
        </p>
      </div>
    </div>
  );
}
