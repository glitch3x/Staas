export const MOCK_SKILLS = [
  {
    id: "solana-audit",
    title: "Solana Smart Contract Auditor",
    description:
      "Audit Solana Anchor and Rust smart contracts for signer checks, PDA validation, and arithmetic vulnerabilities.",
    pricePerCall: 0,
    toolDefinitions: JSON.stringify({
      name: "solana-audit",
      description: "Run an audit on solana smart contract code.",
      input: { type: "object", properties: { code: { type: "string" } } },
    }),
    createdAt: "2026-11-18T13:57:54.613Z",
    _count: { executionLogs: 412 },
  },
  {
    id: "mysten-sui-sdk",
    title: "Mysten Labs Sui SDK",
    description:
      "Interact with the Sui blockchain network, deploy Move packages, and dry-run transactions.",
    pricePerCall: 0.05,
    toolDefinitions: JSON.stringify({
      name: "sui-interact",
      description: "Execute a transaction or read state on the Sui blockchain.",
      input: {
        type: "object",
        properties: { action: { type: "string" }, payload: { type: "object" } },
      },
    }),
    createdAt: "2026-11-19T18:16:44.420Z",
    _count: { executionLogs: 328 },
  },
  {
    id: "rust-security-scanner",
    title: "Rust Security Scanner",
    description:
      "Deep static analysis tool for Rust codebases to detect unsafe blocks and memory leaks.",
    pricePerCall: 0.1,
    toolDefinitions: JSON.stringify({
      name: "rust-scan",
      description: "Scan a rust file for vulnerabilities.",
      input: { type: "object", properties: { fileContent: { type: "string" } } },
    }),
    createdAt: "2026-11-20T18:16:44.437Z",
    _count: { executionLogs: 215 },
  },
  {
    id: "github-repo-analyzer",
    title: "GitHub Repository Analyzer",
    description:
      "Clone and analyze entire GitHub repositories to understand architecture and generate documentation.",
    pricePerCall: 0.15,
    toolDefinitions: JSON.stringify({
      name: "github-analyze",
      description: "Analyze a public GitHub repository.",
      input: { type: "object", properties: { repoUrl: { type: "string" } } },
    }),
    createdAt: "2026-11-22T18:21:46.258Z",
    _count: { executionLogs: 184 },
  },
  {
    id: "postgres-analytics",
    title: "PostgreSQL Analytics Engine",
    description:
      "Safely execute read-only SQL queries against a PostgreSQL database to generate insights.",
    pricePerCall: 0.05,
    toolDefinitions: JSON.stringify({
      name: "postgres-query",
      description: "Execute a read-only SQL query on PostgreSQL.",
      input: { type: "object", properties: { sql: { type: "string" } } },
    }),
    createdAt: "2026-11-24T18:21:46.272Z",
    _count: { executionLogs: 149 },
  },
  {
    id: "aws-lambda-deployer",
    title: "AWS Lambda Deployer",
    description:
      "Zip and deploy Node.js or Python code directly to AWS Lambda via infrastructure as code.",
    pricePerCall: 0.25,
    toolDefinitions: JSON.stringify({
      name: "aws-deploy",
      description: "Deploy code to an AWS Lambda function.",
      input: {
        type: "object",
        properties: { code: { type: "string" }, runtime: { type: "string" } },
      },
    }),
    createdAt: "2026-11-25T18:21:46.282Z",
    _count: { executionLogs: 132 },
  },
];

export const MOCK_DASHBOARD = {
  totalExecutions: 1420,
  activeSkills: MOCK_SKILLS.length,
  avgLatencyMs: 642,
  successRate: 99.8,
  recentLogs: [
    {
      id: "mock-log-1",
      skillId: "solana-audit",
      skillTitle: "Solana Smart Contract Auditor",
      executionType: "api",
      latencyMs: 618,
      createdAt: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    },
    {
      id: "mock-log-2",
      skillId: "mysten-sui-sdk",
      skillTitle: "Mysten Labs Sui SDK",
      executionType: "api",
      latencyMs: 658,
      createdAt: new Date(Date.now() - 14 * 60 * 1000).toISOString(),
    },
    {
      id: "mock-log-3",
      skillId: "github-repo-analyzer",
      skillTitle: "GitHub Repository Analyzer",
      executionType: "api",
      latencyMs: 712,
      createdAt: new Date(Date.now() - 42 * 60 * 1000).toISOString(),
    },
    {
      id: "mock-log-4",
      skillId: "postgres-analytics",
      skillTitle: "PostgreSQL Analytics Engine",
      executionType: "api",
      latencyMs: 589,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
  ],
};

export const MOCK_KEYS = [
  {
    id: "mock-key-1",
    name: "Dev Key",
    keyHash: "staas_dev_key",
    createdAt: "2026-11-18T13:57:54.605Z",
  },
  {
    id: "mock-key-2",
    name: "Production Agent",
    keyHash: "staas_live_8f9c2a1b4e7d3f6a9c0e1d2b3a4f5e6d",
    createdAt: "2026-11-28T09:12:00.000Z",
  },
];

export const MOCK_BILLING = {
  planName: "Developer Pay-As-You-Go",
  basePlanCost: 0,
  executionCount: 1420,
  executionCost: 28.4,
  estimatedTotal: 28.4,
  breakdown: [
    { skillId: "solana-audit", title: "Solana Smart Contract Auditor", calls: 412, cost: 0 },
    { skillId: "mysten-sui-sdk", title: "Mysten Labs Sui SDK", calls: 328, cost: 16.4 },
    { skillId: "postgres-analytics", title: "PostgreSQL Analytics Engine", calls: 149, cost: 7.45 },
  ],
};
