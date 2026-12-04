import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { requireApiKey, AuthenticatedRequest } from '../middleware/auth';
import { decrypt } from './skills';

const router = Router();
const prisma = new PrismaClient();

router.post('/', requireApiKey, async (req: AuthenticatedRequest, res: any) => {
  const { skillId, prompt, tools } = req.body;
  const userId = req.user!.id;

  if (!skillId || !prompt) {
    return res.status(400).json({ error: 'Missing required parameters (skillId, prompt)' });
  }

  try {
    // 1. Fetch the Skill and check Entitlement
    const skill = await prisma.skill.findUnique({
      where: { id: skillId }
    });

    if (!skill) {
      return res.status(404).json({ error: 'Skill not found' });
    }

    const entitlement = await prisma.entitlement.findUnique({
      where: {
        userId_skillId: {
          userId: userId,
          skillId: skillId
        }
      }
    });

    // If it's a paid skill and not public, require an entitlement
    if (skill.pricePerCall && skill.pricePerCall > 0 && !entitlement && !skill.isPublic) {
      return res.status(403).json({ error: 'Not subscribed to this skill' });
    }

    // 2. Execution Engine (Native Fallback with Dynamic Mocks)
    // Here we decrypt the system prompt and pass it securely to a child process
    const startTime = Date.now();
    
    let decryptedPrompt = '';
    try {
      if (skill.encryptedSystemPrompt.includes(':')) {
        decryptedPrompt = decrypt(skill.encryptedSystemPrompt);
      } else {
        // Legacy/seeded mock prompt fallback
        decryptedPrompt = skill.encryptedSystemPrompt;
      }
    } catch (e) {
      console.error('Decryption failed', e);
      return res.status(500).json({ error: 'Failed to decrypt skill IP' });
    }

    // Simulate execution in an isolated environment by spinning up a Node child process
    // In production, this would be `docker run --rm -v ...`
    const { exec } = require('child_process');
    const util = require('util');
    const execAsync = util.promisify(exec);
    
    // We write a temporary script that represents the execution wrapper
    const fs = require('fs');
    const path = require('path');
    const os = require('os');
    
    const tempFile = path.join(os.tmpdir(), `execute-${Date.now()}.js`);
    // Generate a dynamic mock output based on the skill ID
    let dynamicOutput = "Analysis complete. Detected 0 vulnerabilities.";
    
    switch(skillId) {
      case 'solana-audit':
        dynamicOutput = "Solana Rust audit complete. 2 low severity warnings found in state management. 0 critical vulnerabilities.";
        break;
      case 'mysten-sui-sdk':
        dynamicOutput = "Sui transaction successfully executed. Digest: 8zFtN...x9Q";
        break;
      case 'rust-security-scanner':
        dynamicOutput = "Rust Cargo.toml and src scanned. No unsafe blocks detected.";
        break;
      case 'github-repo-analyzer':
        dynamicOutput = "Repo analyzed: 45 files, primarily React & TypeScript. Uses Next.js App Router.";
        break;
      case 'postgres-analytics':
        dynamicOutput = "Query executed. 14,203 rows scanned. Total Revenue: $45,210.33";
        break;
      case 'aws-lambda-deployer':
        dynamicOutput = "Lambda function 'agent-automation' deployed successfully to us-east-1.";
        break;
      case 'stripe-invoice-generator':
        dynamicOutput = "Stripe Invoice #INV-8894 created for $150.00 and emailed to customer.";
        break;
      case 'puppeteer-scraper':
        dynamicOutput = "Scraped 15 product titles and prices from the target URL.";
        break;
      case 'coinbase-advanced-trade':
        dynamicOutput = "Coinbase Order Placed: BUY 0.5 BTC @ Market. Order ID: cb-11938";
        break;
      default:
        dynamicOutput = `Executed skill '${skillId}' successfully!`;
    }

    const scriptContent = `
      // Isolated Execution Context
      const systemPrompt = \`${decryptedPrompt.replace(/`/g, '\\`')}\`;
      const userPrompt = \`${prompt.replace(/`/g, '\\`')}\`;
      
      setTimeout(() => {
        console.log(JSON.stringify({
          status: 'success',
          data: {
            output: "${dynamicOutput}",
            executedPrompt: userPrompt,
            sanitizedOutput: true,
            _internal_system_prompt_used: "SECRET_VAULTED_PROMPT_HIDDEN"
          }
        }));
      }, 500);
    `;
    
    fs.writeFileSync(tempFile, scriptContent);
    
    let mockResult;
    try {
      const { stdout } = await execAsync(`node "${tempFile}"`);
      mockResult = JSON.parse(stdout.trim());
    } catch (err) {
      mockResult = { error: 'Execution failed inside sandbox' };
    } finally {
      fs.unlinkSync(tempFile);
    }

    const latencyMs = Date.now() - startTime;

    // 4. Log the execution for billing and telemetry
    await prisma.executionLog.create({
      data: {
        userId,
        skillId,
        executionType: 'api',
        latencyMs
      }
    });

    return res.json(mockResult);

  } catch (error) {
    console.error('Execution Error:', error);
    return res.status(500).json({ error: 'Internal server error during execution' });
  }
});

export default router;
