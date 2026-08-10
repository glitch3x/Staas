"use client";

import { useState } from "react";
import { Terminal, Copy, CheckCircle2 } from "lucide-react";

export default function ConnectPage() {
  const [skillId, setSkillId] = useState("solana-audit");
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("mcp");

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
    "staas-solana-audit": {
      "command": "npx",
      "args": ["-y", "@staas/mcp-server", "--skill", "${skillId}"],
      "env": {
        "STAAS_API_KEY": "YOUR_API_KEY_HERE"
      }
    }
  }
}`
    },
    langchain: {
      title: "LangChain (Node.js)",
      code: `import { ChatOpenAI } from "@langchain/openai";
import { StaaS } from "@staas/sdk";

// Initialize the StaaS SDK with your API Key
const staas = new StaaS({ apiKey: process.env.STAAS_API_KEY });

// Automatically fetch the tool schema and convert to LangChain tools
const tools = await staas.getLangchainTools(["${skillId}"]);

const llm = new ChatOpenAI({ modelName: "gpt-4" });
const llmWithTools = llm.bindTools(tools);

const result = await llmWithTools.invoke("Run an audit on my solana code.");`
    },
    curl: {
      title: "Raw HTTP (cURL)",
      code: `curl -X POST https://api.staas.com/v1/execute \\
  -H "Content-Type: application/json" \\
  -H "x-api-key: YOUR_API_KEY_HERE" \\
  -d '{
    "skillId": "${skillId}",
    "prompt": "Analyze this smart contract",
    "files": ["base64_encoded_file_content..."]
  }'`
    }
  };

  return (
    <div className="h-full flex flex-col p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Connect Skills</h1>
          <p className="text-slate-500 mt-1">Export your subscribed skills directly into your AI agents and chat apps.</p>
        </div>
        <select 
          value={skillId}
          onChange={(e) => setSkillId(e.target.value)}
          className="border border-slate-200 rounded-lg px-4 py-2 text-sm font-medium focus:outline-none focus:border-blue-500 bg-white cursor-pointer shadow-sm"
        >
          <option value="solana-audit">solana-audit</option>
          <option value="deploy-vercel">deploy-vercel</option>
          <option value="web-scraper">web-scraper</option>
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
            {copied ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
          </button>
          
          <pre className="font-mono text-sm text-slate-300 overflow-x-auto pb-4">
            <code>{snippets[activeTab].code}</code>
          </pre>
        </div>
      </div>
      
      <div className="mt-8 bg-blue-50 border border-blue-100 rounded-xl p-6 text-blue-900">
        <h3 className="font-bold mb-2">How it works</h3>
        <p className="text-blue-800 text-sm mb-4">
          When your agent framework (like LangChain or Cursor) receives this configuration, it dynamically fetches the JSON schema for the <strong>{skillId}</strong> tool from our servers. 
          When the LLM decides to use the tool, the execution is routed securely to the StaaS isolated sandbox.
        </p>
      </div>
    </div>
  );
}
