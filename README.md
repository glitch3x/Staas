# StaaS (Skills-as-a-Service) 🚀

The ultimate Skill-as-a-Service platform. Provide AI agents with secure, encrypted tool execution, featuring native LangChain bindings, usage-based billing, and a marketplace of 20+ premium Web3 and developer skills.

## Architecture

StaaS is a modern monorepo containing:
- **frontend**: A Next.js 14 App Router application (Creator Studio & Marketplace)
- **backend**: An Express/Prisma/SQLite engine handling secure execution and encrypted prompt vaults.
- **sdk**: A Node.js SDK (`@staas/sdk`) that wraps your APIs into LangChain `DynamicStructuredTool`s.
- **sandbox**: A testing environment to securely invoke the SDK locally.

## Getting Started

### 1. Backend Setup
```bash
cd backend
npm install
# Seed the database with 20 premium Web3 skills
node seed.js
# Start the API server on port 8080
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
# Start the Next.js web app on port 3001
npm run dev
```

### 3. Using the SDK
Initialize the SDK in your AI Agent codebase to instantly fetch and bind skills:
```typescript
import { StaaS } from "@staas/sdk";
import { ChatOpenAI } from "@langchain/openai";

const sdk = new StaaS({ apiKey: "YOUR_DEV_KEY", baseUrl: "http://localhost:8080" });

// Fetch LangChain-compatible tools securely from the backend
const tools = await sdk.getLangchainTools(["mysten-sui-sdk", "solana-audit"]);

const llm = new ChatOpenAI({ modelName: "gpt-4" });
const agentWithSkills = llm.bindTools(tools);
```

## Features
- **Creator Studio**: Developers can upload, price, and monetize their own API tools.
- **Encrypted Prompt Vault**: System prompts and IPs are encrypted at rest using `aes-256-cbc`.
- **Dynamic Execution Engine**: Validates API keys and executes sandbox code securely.
- **Web3 Ready**: Comes pre-seeded with Sui, Solana, Polygon, Binance, Coinbase, and Arbitrum integrations.
