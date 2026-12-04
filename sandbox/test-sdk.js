const { StaaS } = require("@staas/sdk");

async function run() {
  console.log("1. Initializing StaaS SDK...");
  const sdk = new StaaS({
    apiKey: process.env.STAAS_API_KEY || "staas_dev_key",
    baseUrl: process.env.STAAS_BASE_URL || "http://localhost:8080",
  });

  console.log("2. Checking backend health...");
  const health = await sdk.health();
  console.log("   Health:", health);

  console.log("3. Listing available skills...");
  const skills = await sdk.listSkills();
  console.log(`   Found ${skills.length} public skills.`);

  console.log("4. Executing 'solana-audit' directly via sdk.execute()...");
  const directResult = await sdk.execute("solana-audit", {
    prompt: "Audit this Anchor program for missing signer checks.",
  });
  console.log("   Direct Result:", directResult);

  console.log("5. Fetching LangChain tools for [mysten-sui-sdk]...");
  const tools = await sdk.getLangchainTools(["mysten-sui-sdk"]);
  if (tools.length === 0) {
    throw new Error("No tools were loaded! Make sure the backend is running and seeded.");
  }

  console.log(`   Loaded tool: ${tools[0].name} — ${tools[0].description}`);
  const toolResult = await tools[0].invoke({
    action: "dryRunTransactionBlock",
    payload: { packageId: "0x123...abc" },
  });
  console.log("   LangChain Tool Output:", toolResult);
  console.log("\nAll SDK checks passed!");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
