import { DynamicStructuredTool } from "@langchain/core/tools";
import { z } from "zod";

export interface StaaSConfig {
  apiKey: string;
  baseUrl?: string;
}

export interface SkillMetadata {
  id: string;
  title: string;
  description: string | null;
  pricePerCall?: string | number;
  toolDefinitions?: string | null;
  createdAt?: string;
  _count?: { executionLogs: number };
}

export interface ExecuteOptions {
  prompt: string;
  tools?: unknown;
}

export interface ExecuteResult {
  status: string;
  data?: {
    output: string;
    executedPrompt?: string;
    sanitizedOutput?: boolean;
    [key: string]: unknown;
  };
  error?: string;
}

function buildZodSchemaFromJsonSchema(inputSchema: any): z.ZodObject<any> {
  const properties = inputSchema?.properties;
  if (!properties || typeof properties !== "object") {
    return z.object({ prompt: z.string().optional() }).passthrough();
  }

  const requiredSet = new Set<string>(
    Array.isArray(inputSchema?.required) ? inputSchema.required : []
  );
  const shape: Record<string, z.ZodTypeAny> = {};

  for (const [key, prop] of Object.entries<any>(properties)) {
    let field: z.ZodTypeAny;
    switch (prop?.type) {
      case "number":
      case "integer":
        field = z.number();
        break;
      case "boolean":
        field = z.boolean();
        break;
      case "array":
        field = z.array(z.any());
        break;
      case "object":
        field = z.record(z.string(), z.any());
        break;
      case "string":
      default:
        field = z.string();
        break;
    }

    if (prop?.description) {
      field = field.describe(String(prop.description));
    }

    shape[key] = requiredSet.has(key) ? field : field.optional();
  }

  return z.object(shape).passthrough();
}

export class StaaS {
  private apiKey: string;
  private baseUrl: string;

  constructor(config: StaaSConfig) {
    if (!config?.apiKey) {
      throw new Error("StaaS SDK requires an apiKey");
    }
    this.apiKey = config.apiKey;
    this.baseUrl = (config.baseUrl || "http://localhost:8080").replace(/\/+$/, "");
  }

  /**
   * Check backend health status.
   */
  async health(): Promise<{ status: string; service: string }> {
    const res = await fetch(`${this.baseUrl}/health`);
    if (!res.ok) {
      throw new Error(`Health check failed: ${res.status} ${res.statusText}`);
    }
    return res.json();
  }

  /**
   * List all public skills available on the StaaS server.
   */
  async listSkills(): Promise<SkillMetadata[]> {
    const res = await fetch(`${this.baseUrl}/api/skills`);
    if (!res.ok) {
      throw new Error(`Failed to fetch StaaS skills: ${res.status} ${res.statusText}`);
    }
    return res.json();
  }

  /**
   * Fetch metadata for a single skill by ID.
   */
  async getSkill(skillId: string): Promise<SkillMetadata> {
    const res = await fetch(`${this.baseUrl}/api/skills/${encodeURIComponent(skillId)}`);
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `Failed to fetch skill '${skillId}': ${res.statusText}`);
    }
    return res.json();
  }

  /**
   * Execute a skill directly in the StaaS sandbox.
   */
  async execute(skillId: string, options: ExecuteOptions | string): Promise<ExecuteResult> {
    const payload =
      typeof options === "string"
        ? { skillId, prompt: options }
        : { skillId, prompt: options.prompt, tools: options.tools };

    const res = await fetch(`${this.baseUrl}/api/execute`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": this.apiKey,
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || `Execution failed: ${res.status} ${res.statusText}`);
    }
    return data;
  }

  /**
   * Fetches the tool schema for the requested skills and builds LangChain compatible tools.
   */
  async getLangchainTools(skillIds: string[]): Promise<DynamicStructuredTool[]> {
    const allSkills = await this.listSkills();
    const tools: DynamicStructuredTool[] = [];

    for (const skillId of skillIds) {
      const skill = allSkills.find((s) => s.id === skillId);
      if (!skill) {
        console.warn(`[StaaS] Skill '${skillId}' not found or not public.`);
        continue;
      }

      let schemaObj: any = {};
      try {
        schemaObj = JSON.parse(skill.toolDefinitions || "{}");
      } catch {
        console.error(`[StaaS] Invalid JSON schema for skill '${skillId}'.`);
        continue;
      }

      const zodSchema = buildZodSchemaFromJsonSchema(schemaObj.input);

      const tool = new DynamicStructuredTool({
        name: schemaObj.name || skill.id,
        description: schemaObj.description || skill.description || "A StaaS AI Skill",
        schema: zodSchema as any,
        func: async (input: any) => {
          try {
            const result = await this.execute(skill.id, {
              prompt: typeof input === "string" ? input : JSON.stringify(input),
            });
            return result.data?.output || JSON.stringify(result);
          } catch (e: any) {
            return `Execution failed: ${e.message}`;
          }
        },
      });

      tools.push(tool);
    }

    return tools;
  }
}
