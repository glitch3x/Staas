"use client";

import { motion } from "framer-motion";
import { Boxes, Zap, Play, ArrowRight, Server, Shield, Code2 } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Home() {
  const [skills, setSkills] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/skills")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setSkills(data);
        }
      })
      .catch((err) => console.error("Failed to load skills", err));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200">
      {/* Navigation */}
      <header className="flex items-center justify-between px-8 py-5 border-b border-slate-200/50 bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2 text-blue-600 font-bold text-xl tracking-tight">
          <Boxes className="w-6 h-6" />
          <span>StaaS</span>
        </div>

        <div className="flex items-center gap-6">
          <Link href="/signin" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
            Sign In
          </Link>
          <Link href="/dashboard" className="px-5 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 shadow-sm shadow-blue-600/20 transition-all hover:shadow-md hover:shadow-blue-600/30">
            Launch Console
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative flex flex-col items-center justify-center pt-32 pb-24 px-4 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-blue-50 rounded-full blur-[120px] -z-10 opacity-70 pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col items-center text-center max-w-4xl"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-xs tracking-wide uppercase mb-8 border border-blue-200/50">
            <Zap className="w-3.5 h-3.5" />
            The Ultimate Skill-as-a-Service Platform
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
            Empower Your AI Agents with <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              Active Developer Skills
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mb-12 leading-relaxed">
            Provide your AI with the proper tools to write, execute, and deploy code securely. StaaS offers isolated execution environments so your agents can code without limits.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
            <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 shadow-lg shadow-blue-600/25 transition-all hover:shadow-xl hover:shadow-blue-600/40 flex items-center justify-center gap-2 group">
              Equip Your AI Agent
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>

        {/* Code Demonstration Window */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="mt-20 w-full max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/10 border border-slate-200/50 bg-[#0d1117]"
        >
          {/* Window Header */}
          <div className="flex items-center px-4 py-3 bg-[#161b22] border-b border-slate-700/50">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
            </div>
            <div className="mx-auto flex items-center text-xs text-slate-400 font-mono">
              agent-execution.ts
            </div>
          </div>
          {/* Code Body */}
          <div className="p-6 text-sm font-mono text-slate-300 overflow-x-auto">
            <div className="flex">
              <span className="text-slate-500 mr-4 select-none">1</span>
              <span><span className="text-purple-400">import</span> {'{ Agent }'} <span className="text-purple-400">from</span> <span className="text-emerald-300">'@staas/sdk'</span>;</span>
            </div>
            <div className="flex">
              <span className="text-slate-500 mr-4 select-none">2</span>
              <span></span>
            </div>
            <div className="flex">
              <span className="text-slate-500 mr-4 select-none">3</span>
              <span><span className="text-blue-400">const</span> agent = <span className="text-purple-400">new</span> <span className="text-amber-300">Agent</span>({'{'}</span>
            </div>
            <div className="flex">
              <span className="text-slate-500 mr-4 select-none">4</span>
              <span>  apiKey: process.env.<span className="text-blue-300">STAAS_API_KEY</span>,</span>
            </div>
            <div className="flex">
              <span className="text-slate-500 mr-4 select-none">5</span>
              <span>  skills: [<span className="text-emerald-300">'solana-audit'</span>, <span className="text-emerald-300">'deploy-vercel'</span>]</span>
            </div>
            <div className="flex">
              <span className="text-slate-500 mr-4 select-none">6</span>
              <span>{'}'});</span>
            </div>
            <div className="flex">
              <span className="text-slate-500 mr-4 select-none">7</span>
              <span></span>
            </div>
            <div className="flex">
              <span className="text-slate-500 mr-4 select-none">8</span>
              <span><span className="text-slate-500 italic">// The agent can now securely execute code in an isolated sandbox</span></span>
            </div>
            <div className="flex">
              <span className="text-slate-500 mr-4 select-none">9</span>
              <span><span className="text-blue-400">const</span> result = <span className="text-purple-400">await</span> agent.<span className="text-blue-200">execute</span>({'{'}</span>
            </div>
            <div className="flex">
              <span className="text-slate-500 mr-4 select-none">10</span>
              <span>  prompt: <span className="text-emerald-300">"Audit this smart contract and deploy the frontend."</span></span>
            </div>
            <div className="flex">
              <span className="text-slate-500 mr-4 select-none">11</span>
              <span>{'}'});</span>
            </div>
            <div className="flex">
              <span className="text-slate-500 mr-4 select-none">12</span>
              <span></span>
            </div>
            <div className="flex">
              <span className="text-slate-500 mr-4 select-none">13</span>
              <span>console.<span className="text-blue-200">log</span>(result.<span className="text-blue-300">status</span>); <span className="text-slate-500 italic">// "Success: Deployed to production"</span></span>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Featured Skills Marketplace Section */}
      <section className="py-24 bg-white relative border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Featured Web3 Skills</h2>
            <p className="mt-4 text-lg text-slate-600">Give your agents the power to interact with blockchains natively.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {skills.length > 0 ? (
              skills.map((skill) => (
                <div key={skill.id} className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group relative overflow-hidden flex flex-col">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-cyan-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                      <Code2 className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-semibold px-3 py-1 bg-slate-100 text-slate-600 rounded-full">
                      ${skill.pricePerCall === 0 ? "Free" : skill.pricePerCall} / call
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{skill.title}</h3>
                  <p className="text-slate-600 text-sm mb-6 flex-1 leading-relaxed">
                    {skill.description || "No description provided."}
                  </p>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <code className="text-xs font-mono text-slate-400 bg-slate-50 px-2 py-1 rounded">
                      ID: {skill.id}
                    </code>
                    <Link href="/dashboard/connect" className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
                      Integrate <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center py-12 text-slate-500">
                Loading marketplace...
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Everything you need to give AI actual agency</h2>
            <p className="mt-4 text-lg text-slate-600">StaaS provides the infrastructure for safe, scalable AI code execution.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
                <Boxes className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Isolated Sandboxes</h3>
              <p className="text-slate-600 leading-relaxed">Code never runs on your servers. Every skill executes in an ephemeral Docker container or Lambda micro-sandbox.</p>
            </div>
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Instant MCP Integration</h3>
              <p className="text-slate-600 leading-relaxed">Connect to the Model Context Protocol natively. Your AI agents instantly discover and utilize your published skills.</p>
            </div>
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center mb-6">
                <Play className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Absolute IP Protection</h3>
              <p className="text-slate-600 leading-relaxed">System prompts and tool code never reach the user's browser. Proprietary logic stays encrypted in our Vault.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl font-bold sm:text-4xl">Get started.</h2>
            <p className="mt-4 text-lg text-slate-400">From prompt to execution in milliseconds.</p>
          </div>
          
          <div className="space-y-16 relative z-10">
            
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-16 h-16 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-2xl font-bold border border-blue-500/30 flex-shrink-0">1</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-3">Install the SDK</h3>
                <p className="text-slate-400 mb-6">Add StaaS SDK to your autonomous agent framework.</p>
                <div className="rounded-xl overflow-hidden shadow-2xl bg-[#0d1117] border border-slate-700/50">
                  <div className="flex items-center px-4 py-3 bg-[#161b22] border-b border-slate-700/50">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-rose-500" />
                      <div className="w-3 h-3 rounded-full bg-amber-500" />
                      <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    </div>
                    <div className="mx-auto flex items-center text-xs text-slate-400 font-mono">bash</div>
                  </div>
                  <div className="p-4 text-sm font-mono text-slate-300">
                    <span className="text-blue-400">$</span> npm install @staas/sdk
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-16 h-16 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-2xl font-bold border border-blue-500/30 flex-shrink-0">2</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-3">Initialize Agent Skills</h3>
                <p className="text-slate-400 mb-6">Pass the API key and list of skills your agent should have access to.</p>
                <div className="rounded-xl overflow-hidden shadow-2xl bg-[#0d1117] border border-slate-700/50">
                  <div className="flex items-center px-4 py-3 bg-[#161b22] border-b border-slate-700/50">
                    <div className="mx-auto flex items-center text-xs text-slate-400 font-mono">agent.ts</div>
                  </div>
                  <div className="p-4 text-sm font-mono text-slate-300">
                    <span className="text-purple-400">const</span> sdk = <span className="text-purple-400">new</span> <span className="text-amber-300">StaaS</span>({'{'}<br/>
                    &nbsp;&nbsp;apiKey: process.env.<span className="text-blue-300">STAAS_API_KEY</span>,<br/>
                    &nbsp;&nbsp;skills: [<span className="text-emerald-300">'fs-read'</span>, <span className="text-emerald-300">'docker-run'</span>]<br/>
                    {'}'});
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-16 h-16 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-2xl font-bold border border-blue-500/30 flex-shrink-0">3</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-3">Execute & Return</h3>
                <p className="text-slate-400 mb-6">Your agent automatically maps tool calls to StaaS execution endpoints.</p>
                <div className="rounded-xl overflow-hidden shadow-2xl bg-[#0d1117] border border-slate-700/50">
                  <div className="flex items-center px-4 py-3 bg-[#161b22] border-b border-slate-700/50">
                    <div className="mx-auto flex items-center text-xs text-slate-400 font-mono">execution.ts</div>
                  </div>
                  <div className="p-4 text-sm font-mono text-slate-300">
                    <span className="text-purple-400">const</span> response = <span className="text-purple-400">await</span> sdk.<span className="text-blue-200">executeSkill</span>({'{'}<br/>
                    &nbsp;&nbsp;prompt: <span className="text-emerald-300">"Run a port scan on localhost"</span><br/>
                    {'}'});<br/>
                    console.<span className="text-blue-200">log</span>(response.<span className="text-blue-300">results</span>);
                  </div>
                </div>
              </div>
            </div>

          </div>
          
          <div className="mt-16 text-center">
            <Link href="/dashboard" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20">
              Read the docs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Simple, usage-based pricing</h2>
            <p className="mt-4 text-lg text-slate-600">Pay only for what your agents execute.</p>
          </div>
          <div className="max-w-md mx-auto bg-white rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100">
            <div className="p-8 text-center border-b border-slate-100">
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Developer Pro</h3>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-5xl font-extrabold text-slate-900">$0.02</span>
                <span className="text-slate-500">/ execution</span>
              </div>
            </div>
            <div className="p-8 bg-slate-50/50">
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-slate-700">
                  <Zap className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                  Unlimited Skills
                </li>
                <li className="flex items-center text-slate-700">
                  <Zap className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                  Docker & Lambda isolation
                </li>
                <li className="flex items-center text-slate-700">
                  <Zap className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                  AES-256 IP Encryption
                </li>
              </ul>
              <Link href="/dashboard" className="block w-full py-3 px-4 bg-slate-900 text-white text-center font-semibold rounded-xl hover:bg-slate-800 transition-colors">
                Start Building Free
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Limitless capabilities for your agents</h2>
            <p className="mt-4 text-lg text-slate-600">Give your AI the exact skills it needs to automate complex workflows.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-blue-600 font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Web Scraping & Data Extraction</h3>
                  <p className="text-slate-600">Equip your agent with a headless browser skill. It can navigate to any site, extract structured data, and return it directly to the prompt context.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-emerald-600 font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Crypto & Smart Contract Auditing</h3>
                  <p className="text-slate-600">Provide your AI with Solana CLI or Foundry skills. It can compile contracts, run test suites, and analyze vulnerabilities in a secure sandbox.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-purple-600 font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Database & API Operations</h3>
                  <p className="text-slate-600">Give your agent read/write access to staging databases or internal APIs through encrypted vault credentials.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-900 rounded-2xl p-8 text-slate-300 font-mono text-sm shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
              <div className="mb-4 text-slate-500">System Log</div>
              <div className="space-y-2">
                <p><span className="text-emerald-400">→</span> Agent requested skill: <span className="text-blue-300">`solana-audit`</span></p>
                <p className="text-slate-500">Decrypting prompt from Vault...</p>
                <p className="text-slate-500">Provisioning secure Docker container...</p>
                <p><span className="text-emerald-400">→</span> Executing `cargo build-sbf`...</p>
                <p className="text-amber-400">! Warning found in instruction.rs:L42</p>
                <p><span className="text-emerald-400">→</span> Sandbox destroyed.</p>
                <p className="text-purple-400">Returning results to LLM.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-50/50 backdrop-blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Ready to empower your AI?</h2>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            Join the platform that provides isolated, secure, and monetizable skills for the next generation of autonomous agents.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/dashboard" className="px-8 py-4 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 shadow-lg shadow-blue-600/25 transition-all text-lg">
              Get Started for Free
            </Link>
            <Link href="#documentation" className="px-8 py-4 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 hover:border-blue-300 hover:text-blue-700 transition-all text-lg">
              Read the Docs
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Product</h4>
              <ul className="space-y-4 text-sm text-slate-600">
                <li><Link href="#" className="hover:text-blue-600 flex items-center gap-2"><Boxes className="w-4 h-4 text-slate-400" /> Quick Start</Link></li>
                <li><Link href="#" className="hover:text-blue-600 flex items-center gap-2"><Zap className="w-4 h-4 text-slate-400" /> How It Works</Link></li>
                <li><Link href="#" className="hover:text-blue-600 flex items-center gap-2"><Play className="w-4 h-4 text-slate-400" /> SDK Reference</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6">Docs</h4>
              <ul className="space-y-4 text-sm text-slate-600">
                <li><Link href="#" className="hover:text-blue-600 flex items-center gap-2"><Boxes className="w-4 h-4 text-slate-400" /> Backend API</Link></li>
                <li><Link href="#" className="hover:text-blue-600 flex items-center gap-2"><Zap className="w-4 h-4 text-slate-400" /> Environment</Link></li>
                <li><Link href="#" className="hover:text-blue-600 flex items-center gap-2"><Play className="w-4 h-4 text-slate-400" /> Security</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6">Community</h4>
              <ul className="space-y-4 text-sm text-slate-600">
                <li><Link href="#" className="hover:text-blue-600 flex items-center gap-2"><Boxes className="w-4 h-4 text-slate-400" /> GitHub</Link></li>
                <li><Link href="#" className="hover:text-blue-600 flex items-center gap-2"><Zap className="w-4 h-4 text-slate-400" /> Discord Server</Link></li>
                <li><Link href="#" className="hover:text-blue-600 flex items-center gap-2"><Play className="w-4 h-4 text-slate-400" /> Twitter / X</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-slate-600">
                <li><Link href="#" className="hover:text-blue-600">Developer Guide</Link></li>
                <li><Link href="#" className="hover:text-blue-600">Hosted API</Link></li>
                <li><Link href="#" className="hover:text-blue-600">All docs</Link></li>
              </ul>
            </div>

          </div>

          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-slate-200 text-sm text-slate-500">
            <p>Built for the StaaS ecosystem · GPL-3.0 · © {new Date().getFullYear()}</p>
            <p className="mt-4 md:mt-0">Made with ♥ by glitch3x</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
