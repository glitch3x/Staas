const { StaaS } = require('@staas/sdk');

async function run() {
  console.log("Initializing StaaS SDK...");
  const sdk = new StaaS({
    apiKey: "staas_dev_key",
    baseUrl: "http://localhost:8080"
  });

  console.log("Fetching LangChain tools for [mysten-sui-sdk]...");
  const tools = await sdk.getLangchainTools(["mysten-sui-sdk"]);
  
  if (tools.length === 0) {
    console.error("No tools were loaded! Make sure the backend is running and the database is seeded.");
    process.exit(1);
  }

  const solanaAuditTool = tools[0];
  console.log(`Loaded tool: ${solanaAuditTool.name}`);
  console.log(`Description: ${solanaAuditTool.description}`);

  console.log("\nExecuting tool natively (simulating LLM invocation)...");
  
  // The LLM decides what arguments to pass based on the JSON schema
  const mockLLMInput = {
    action: "dryRunTransactionBlock",
    payload: { packageId: "0x123...abc" }
  };

  const result = await tools[0].invoke(mockLLMInput);
  
  console.log("\n=== Execution Result ===");
  console.log(result);
  console.log("========================");
}

run().catch(console.error);
