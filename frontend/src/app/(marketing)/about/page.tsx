import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen pt-32 pb-24 text-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8">About StaaS</h1>
        
        <div className="prose prose-lg text-slate-600 max-w-none">
          <p className="lead text-2xl text-slate-800 mb-8 font-medium">
            We are building the universal tool layer for the AI age, ensuring that creators get paid for their skills without compromising their intellectual property.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">The Problem</h2>
          <p>
            As Large Language Models (LLMs) become more advanced, the bottleneck is no longer intelligence—it's execution. Agents need tools to interact with the world. However, developers who build these highly specialized tools (skills) have no way to monetize them without exposing their proprietary code and system prompts to the consumer's LLM, risking immediate IP theft.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">Our Solution</h2>
          <p>
            StaaS (Skill-as-a-Service) introduces a novel paradigm: <strong>Black-box execution for AI skills.</strong>
          </p>
          <p>
            When a creator publishes a skill on StaaS, their prompts and code are encrypted and vaulted. When an agent wants to use that skill, it sends the required JSON arguments to our API. We execute the skill in a highly isolated, ephemeral container, sanitize the output, and return the result to the agent.
          </p>
          <p>
            The creator gets paid per execution, and their IP never leaves our secure sandbox.
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">Join the Network</h2>
          <p>
            Whether you are building the next generation of autonomous agents and need tools to power them, or you are an expert engineer who wants to monetize your specialized scripts, StaaS is the platform for you.
          </p>
        </div>
      </div>
    </div>
  );
}
