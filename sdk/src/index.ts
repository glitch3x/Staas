import { DynamicStructuredTool } from "@langchain/core/tools";
import { z } from "zod";

export interface StaaSConfig {
  apiKey: string;
  baseUrl?: string;
}

export class StaaS {
  private apiKey: string;
  private baseUrl: string;

  constructor(config: StaaSConfig) {
    this.apiKey = config.apiKey;
    // Default to local backend for MVP
    this.baseUrl = config.baseUrl || "http://localhost:8080";
  }

  /**
   * Fetches the tool schema for the requested skills and builds LangChain compatible tools.
   * @param skillIds Array of skill IDs to load (e.g. ['solana-audit'])
   * @returns Array of LangChain DynamicStructuredTool
   */
  async getLangchainTools(skillIds: string[]): Promise<DynamicStructuredTool[]> {
    // 1. Fetch skill metadata (including JSON schema) from backend
    // In a production app, we would have a dedicated batch endpoint for this
    const response = await fetch(`${this.baseUrl}/api/skills`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch StaaS skills: ${response.statusText}`);
    }

    const allSkills: any[] = await response.json();
    const tools: DynamicStructuredTool[] = [];

    for (const skillId of skillIds) {
      const skill = allSkills.find((s) => s.id === skillId);
      if (!skill) {
        console.warn(`[StaaS] Skill '${skillId}' not found or you do not have access.`);
        continue;
      }

      // 2. Parse the stringified JSON schema from the backend
      let schemaObj;
      try {
        schemaObj = JSON.parse(skill.toolDefinitions || '{}');
      } catch (e) {
        console.error(`[StaaS] Invalid JSON schema for skill '${skillId}'.`);
        continue;
      }

      // For MVP, we're assuming a simple Zod schema structure.
      // A more robust implementation would parse the JSON schema into a Zod object dynamically.
      // E.g., using `json-schema-to-zod`. Here we just use a generic record since we need to pass a Zod schema to Langchain.
      const genericZodSchema = z.object({ input: z.any().optional() });

      // 3. Construct the LangChain Tool
      const tool = new DynamicStructuredTool({
        name: schemaObj.name || skill.id,
        description: schemaObj.description || skill.description || "A StaaS AI Skill",
        schema: genericZodSchema,
        func: async (input: any) => {
          // 4. When the LLM decides to use this tool, execute it via the StaaS backend API
          try {
            const execRes = await fetch(`${this.baseUrl}/api/execute`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "x-api-key": this.apiKey
              },
              body: JSON.stringify({
                skillId: skill.id,
                // Stringify the agent's structured arguments into the prompt field for the sandbox script
                prompt: JSON.stringify(input)
              })
            });

            if (!execRes.ok) {
              const errData = await execRes.json().catch(() => ({}));
              return `Error executing skill: ${errData.error || execRes.statusText}`;
            }

            const data = await execRes.json();
            return data.data?.output || JSON.stringify(data);
          } catch (e: any) {
            return `Execution failed: ${e.message}`;
          }
        }
      });

      tools.push(tool as any);
    }

    return tools;
  }
}
