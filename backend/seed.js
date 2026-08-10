const { PrismaClient } = require('@prisma/client');
const crypto = require('crypto');

const ENCRYPTION_KEY = crypto.scryptSync('staas_super_secret_master_key', 'salt', 32);
const ALGORITHM = 'aes-256-cbc';

function encrypt(text) {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(ALGORITHM, ENCRYPTION_KEY, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return `${iv.toString('hex')}:${encrypted}`;
}

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  
  const user = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com'
    }
  });

  let apiKey = await prisma.apiKey.findFirst({
    where: { keyHash: 'staas_dev_key' }
  });
  if (!apiKey) {
    apiKey = await prisma.apiKey.create({
      data: {
        userId: user.id,
        keyHash: 'staas_dev_key',
        name: 'Dev Key'
      }
    });
  }

  const skill = await prisma.skill.upsert({
    where: { id: 'solana-audit' },
    update: { isPublic: true },
    create: {
      id: 'solana-audit',
      title: 'Solana Smart Contract Auditor',
      description: 'Finds vulnerabilities in Rust smart contracts.',
      pricePerCall: 0,
      isPublic: true,
      encryptedSystemPrompt: encrypt('You are a senior Solana security auditor. Read the provided Rust code and output any vulnerabilities.'),
      toolDefinitions: JSON.stringify({
        name: "solana-audit",
        description: "Run an audit on solana smart contract code.",
        input: { type: "object", properties: { code: { type: "string" } } }
      })
    }
  });

  const mystenSkill = await prisma.skill.upsert({
    where: { id: 'mysten-sui-sdk' },
    update: { isPublic: true },
    create: {
      id: 'mysten-sui-sdk',
      title: 'Mysten Labs Sui SDK',
      description: 'Interact with the Sui blockchain network, deploy packages, and manage objects.',
      pricePerCall: 0.05,
      isPublic: true,
      encryptedSystemPrompt: encrypt('You are a Sui blockchain agent. You can read the Sui state and output Move call transactions.'),
      toolDefinitions: JSON.stringify({
        name: "sui-interact",
        description: "Execute a transaction or read state on the Sui blockchain.",
        input: { type: "object", properties: { action: { type: "string" }, payload: { type: "object" } } }
      })
    }
  });

  const rustSkill = await prisma.skill.upsert({
    where: { id: 'rust-security-scanner' },
    update: { isPublic: true },
    create: {
      id: 'rust-security-scanner',
      title: 'Rust Security Scanner',
      description: 'Deep static analysis tool for Rust codebases to detect unsafe blocks and memory leaks.',
      pricePerCall: 0.10,
      isPublic: true,
      encryptedSystemPrompt: encrypt('You are a Rust security engineer. Analyze the cargo project and flag unsafe patterns.'),
      toolDefinitions: JSON.stringify({
        name: "rust-scan",
        description: "Scan a rust file for vulnerabilities.",
        input: { type: "object", properties: { fileContent: { type: "string" } } }
      })
    }
  });

  const githubSkill = await prisma.skill.upsert({
    where: { id: 'github-repo-analyzer' },
    update: { isPublic: true },
    create: {
      id: 'github-repo-analyzer',
      title: 'GitHub Repository Analyzer',
      description: 'Clone and analyze entire GitHub repositories to understand architecture and generate documentation.',
      pricePerCall: 0.15,
      isPublic: true,
      encryptedSystemPrompt: encrypt('You are an expert software architect. Analyze the provided git repository URL and output a detailed architectural breakdown.'),
      toolDefinitions: JSON.stringify({
        name: "github-analyze",
        description: "Analyze a public GitHub repository.",
        input: { type: "object", properties: { repoUrl: { type: "string" } } }
      })
    }
  });

  const postgresSkill = await prisma.skill.upsert({
    where: { id: 'postgres-analytics' },
    update: { isPublic: true },
    create: {
      id: 'postgres-analytics',
      title: 'PostgreSQL Analytics Engine',
      description: 'Safely execute read-only SQL queries against a PostgreSQL database to generate insights.',
      pricePerCall: 0.05,
      isPublic: true,
      encryptedSystemPrompt: encrypt('You are a Data Analyst. Translate the user query into a read-only PostgreSQL query and execute it.'),
      toolDefinitions: JSON.stringify({
        name: "postgres-query",
        description: "Execute a read-only SQL query on PostgreSQL.",
        input: { type: "object", properties: { sql: { type: "string" } } }
      })
    }
  });

  const awsSkill = await prisma.skill.upsert({
    where: { id: 'aws-lambda-deployer' },
    update: { isPublic: true },
    create: {
      id: 'aws-lambda-deployer',
      title: 'AWS Lambda Deployer',
      description: 'Zip and deploy Node.js or Python code directly to AWS Lambda via infrastructure as code.',
      pricePerCall: 0.25,
      isPublic: true,
      encryptedSystemPrompt: encrypt('You are a DevOps engineer. Take the provided code snippet, bundle it, and deploy it to AWS Lambda.'),
      toolDefinitions: JSON.stringify({
        name: "aws-deploy",
        description: "Deploy code to an AWS Lambda function.",
        input: { type: "object", properties: { code: { type: "string" }, runtime: { type: "string" } } }
      })
    }
  });

  const ethSkill = await prisma.skill.upsert({
    where: { id: 'eth-contract-deployer' },
    update: { isPublic: true },
    create: {
      id: 'eth-contract-deployer',
      title: 'Ethereum Contract Deployer',
      description: 'Compile and deploy Solidity smart contracts to the Ethereum network.',
      pricePerCall: 0.20,
      isPublic: true,
      encryptedSystemPrompt: encrypt('Deploy the provided Solidity contract to Ethereum.'),
      toolDefinitions: JSON.stringify({
        name: "eth-deploy",
        description: "Deploy an Ethereum smart contract.",
        input: { type: "object", properties: { sourceCode: { type: "string" } } }
      })
    }
  });

  const slackSkill = await prisma.skill.upsert({
    where: { id: 'slack-notifier' },
    update: { isPublic: true },
    create: {
      id: 'slack-notifier',
      title: 'Slack Workspace Notifier',
      description: 'Send formatted messages and alerts to a specific Slack channel.',
      pricePerCall: 0.01,
      isPublic: true,
      encryptedSystemPrompt: encrypt('Send the message to the Slack API.'),
      toolDefinitions: JSON.stringify({
        name: "slack-notify",
        description: "Send a message to Slack.",
        input: { type: "object", properties: { channel: { type: "string" }, message: { type: "string" } } }
      })
    }
  });

  const stripeSkill = await prisma.skill.upsert({
    where: { id: 'stripe-invoice-generator' },
    update: { isPublic: true },
    create: {
      id: 'stripe-invoice-generator',
      title: 'Stripe Invoice Generator',
      description: 'Generate and send a Stripe invoice to a specified customer email.',
      pricePerCall: 0.10,
      isPublic: true,
      encryptedSystemPrompt: encrypt('Create a Stripe invoice for the customer.'),
      toolDefinitions: JSON.stringify({
        name: "stripe-invoice",
        description: "Generate a Stripe invoice.",
        input: { type: "object", properties: { email: { type: "string" }, amount: { type: "number" } } }
      })
    }
  });

  const jiraSkill = await prisma.skill.upsert({
    where: { id: 'jira-ticket-creator' },
    update: { isPublic: true },
    create: {
      id: 'jira-ticket-creator',
      title: 'Jira Ticket Creator',
      description: 'Create and assign a Jira issue directly from your agent context.',
      pricePerCall: 0.02,
      isPublic: true,
      encryptedSystemPrompt: encrypt('Create a Jira issue.'),
      toolDefinitions: JSON.stringify({
        name: "jira-create",
        description: "Create a Jira ticket.",
        input: { type: "object", properties: { projectKey: { type: "string" }, summary: { type: "string" } } }
      })
    }
  });

  const scraperSkill = await prisma.skill.upsert({
    where: { id: 'puppeteer-scraper' },
    update: { isPublic: true },
    create: {
      id: 'puppeteer-scraper',
      title: 'Headless Web Scraper',
      description: 'Spin up a Puppeteer instance to scrape data from complex JS-heavy websites.',
      pricePerCall: 0.08,
      isPublic: true,
      encryptedSystemPrompt: encrypt('Scrape the URL using Puppeteer.'),
      toolDefinitions: JSON.stringify({
        name: "web-scrape",
        description: "Scrape a website.",
        input: { type: "object", properties: { url: { type: "string" } } }
      })
    }
  });

  const s3Skill = await prisma.skill.upsert({
    where: { id: 'aws-s3-explorer' },
    update: { isPublic: true },
    create: {
      id: 'aws-s3-explorer',
      title: 'AWS S3 Bucket Explorer',
      description: 'List, read, and write files to private AWS S3 buckets securely.',
      pricePerCall: 0.05,
      isPublic: true,
      encryptedSystemPrompt: encrypt('Interact with AWS S3.'),
      toolDefinitions: JSON.stringify({
        name: "s3-interact",
        description: "Read or write to S3.",
        input: { type: "object", properties: { bucket: { type: "string" }, key: { type: "string" } } }
      })
    }
  });

  const twilioSkill = await prisma.skill.upsert({
    where: { id: 'twilio-sms' },
    update: { isPublic: true },
    create: {
      id: 'twilio-sms',
      title: 'Twilio SMS Sender',
      description: 'Dispatch an SMS message to any phone number globally.',
      pricePerCall: 0.03,
      isPublic: true,
      encryptedSystemPrompt: encrypt('Send SMS via Twilio.'),
      toolDefinitions: JSON.stringify({
        name: "twilio-sms",
        description: "Send an SMS message.",
        input: { type: "object", properties: { phoneNumber: { type: "string" }, message: { type: "string" } } }
      })
    }
  });

  const whisperSkill = await prisma.skill.upsert({
    where: { id: 'openai-whisper' },
    update: { isPublic: true },
    create: {
      id: 'openai-whisper',
      title: 'Whisper Audio Transcriber',
      description: 'Convert audio files directly into structured text using OpenAI Whisper.',
      pricePerCall: 0.15,
      isPublic: true,
      encryptedSystemPrompt: encrypt('Transcribe audio with Whisper.'),
      toolDefinitions: JSON.stringify({
        name: "audio-transcribe",
        description: "Transcribe audio to text.",
        input: { type: "object", properties: { audioUrl: { type: "string" } } }
      })
    }
  });

  const pandasSkill = await prisma.skill.upsert({
    where: { id: 'pandas-data-analysis' },
    update: { isPublic: true },
    create: {
      id: 'pandas-data-analysis',
      title: 'Pandas Data Analysis',
      description: 'Execute Python Pandas code to clean, aggregate, and visualize CSV data.',
      pricePerCall: 0.12,
      isPublic: true,
      encryptedSystemPrompt: encrypt('Run python pandas script.'),
      toolDefinitions: JSON.stringify({
        name: "pandas-analyze",
        description: "Analyze CSV data with Pandas.",
        input: { type: "object", properties: { csvData: { type: "string" }, operation: { type: "string" } } }
      })
    }
  });

  const robinhoodSkill = await prisma.skill.upsert({
    where: { id: 'robinhood-crypto' },
    update: { isPublic: true },
    create: {
      id: 'robinhood-crypto',
      title: 'Robinhood Crypto API',
      description: 'Execute trades, read account balances, and fetch real-time crypto prices via Robinhood.',
      pricePerCall: 0.10,
      isPublic: true,
      encryptedSystemPrompt: encrypt('Execute trades on Robinhood Crypto.'),
      toolDefinitions: JSON.stringify({
        name: "robinhood-trade",
        description: "Trade crypto on Robinhood.",
        input: { type: "object", properties: { ticker: { type: "string" }, action: { type: "string" }, amount: { type: "number" } } }
      })
    }
  });

  const binanceSkill = await prisma.skill.upsert({
    where: { id: 'binance-spot-trading' },
    update: { isPublic: true },
    create: {
      id: 'binance-spot-trading',
      title: 'Binance Spot Trading API',
      description: 'Place market and limit orders directly on the Binance spot market.',
      pricePerCall: 0.15,
      isPublic: true,
      encryptedSystemPrompt: encrypt('Place orders on Binance.'),
      toolDefinitions: JSON.stringify({
        name: "binance-order",
        description: "Place a Binance spot order.",
        input: { type: "object", properties: { symbol: { type: "string" }, side: { type: "string" }, type: { type: "string" }, quantity: { type: "number" } } }
      })
    }
  });

  const polygonSkill = await prisma.skill.upsert({
    where: { id: 'polygon-deployer' },
    update: { isPublic: true },
    create: {
      id: 'polygon-deployer',
      title: 'Polygon Smart Contract Deployer',
      description: 'Deploy low-fee, EVM-compatible smart contracts directly to the Polygon (MATIC) network.',
      pricePerCall: 0.05,
      isPublic: true,
      encryptedSystemPrompt: encrypt('Deploy contracts to Polygon.'),
      toolDefinitions: JSON.stringify({
        name: "polygon-deploy",
        description: "Deploy to Polygon.",
        input: { type: "object", properties: { bytecode: { type: "string" }, abi: { type: "string" } } }
      })
    }
  });

  const coinbaseSkill = await prisma.skill.upsert({
    where: { id: 'coinbase-advanced-trade' },
    update: { isPublic: true },
    create: {
      id: 'coinbase-advanced-trade',
      title: 'Coinbase Advanced Trade API',
      description: 'Interact with Coinbase Advanced Trade for programmatic algorithmic crypto trading.',
      pricePerCall: 0.20,
      isPublic: true,
      encryptedSystemPrompt: encrypt('Trade via Coinbase Advanced Trade.'),
      toolDefinitions: JSON.stringify({
        name: "coinbase-trade",
        description: "Execute a Coinbase trade.",
        input: { type: "object", properties: { productId: { type: "string" }, side: { type: "string" }, orderConfiguration: { type: "object" } } }
      })
    }
  });

  const arbitrumSkill = await prisma.skill.upsert({
    where: { id: 'arbitrum-bridge' },
    update: { isPublic: true },
    create: {
      id: 'arbitrum-bridge',
      title: 'Arbitrum L2 Bridge',
      description: 'Bridge assets between Ethereum L1 and Arbitrum L2 natively.',
      pricePerCall: 0.25,
      isPublic: true,
      encryptedSystemPrompt: encrypt('Bridge tokens to Arbitrum.'),
      toolDefinitions: JSON.stringify({
        name: "arbitrum-bridge",
        description: "Bridge assets to Arbitrum.",
        input: { type: "object", properties: { tokenAddress: { type: "string" }, amount: { type: "string" } } }
      })
    }
  });

  await prisma.entitlement.upsert({
    where: { userId_skillId: { userId: user.id, skillId: skill.id } },
    update: {},
    create: {
      userId: user.id,
      skillId: skill.id
    }
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
