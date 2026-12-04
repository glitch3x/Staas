import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const DEFAULT_SKILLS = [
  {
    id: 'solana-audit',
    title: 'Solana Smart Contract Auditor',
    description: 'Audit Solana Anchor and Rust smart contracts for security vulnerabilities.',
    pricePerCall: 0,
    toolDefinitions: JSON.stringify({
      name: 'solana-audit',
      description: 'Run an audit on solana smart contract code.',
      input: { type: 'object', properties: { code: { type: 'string' } } }
    })
  },
  {
    id: 'mysten-sui-sdk',
    title: 'Mysten Labs Sui SDK',
    description: 'Interact with the Sui blockchain network, deploy packages, and manage objects.',
    pricePerCall: 0.05,
    toolDefinitions: JSON.stringify({
      name: 'sui-interact',
      description: 'Execute a transaction or read state on the Sui blockchain.',
      input: { type: 'object', properties: { action: { type: 'string' }, payload: { type: 'object' } } }
    })
  },
  {
    id: 'rust-security-scanner',
    title: 'Rust Security Scanner',
    description: 'Deep static analysis tool for Rust codebases to detect unsafe blocks and memory leaks.',
    pricePerCall: 0.1,
    toolDefinitions: JSON.stringify({
      name: 'rust-scan',
      description: 'Scan a rust file for vulnerabilities.',
      input: { type: 'object', properties: { fileContent: { type: 'string' } } }
    })
  },
  {
    id: 'github-repo-analyzer',
    title: 'GitHub Repository Analyzer',
    description: 'Clone and analyze entire GitHub repositories to understand architecture and generate documentation.',
    pricePerCall: 0.15,
    toolDefinitions: JSON.stringify({
      name: 'github-analyze',
      description: 'Analyze a public GitHub repository.',
      input: { type: 'object', properties: { repoUrl: { type: 'string' } } }
    })
  },
  {
    id: 'postgres-analytics',
    title: 'PostgreSQL Analytics Engine',
    description: 'Safely execute read-only SQL queries against a PostgreSQL database to generate insights.',
    pricePerCall: 0.05,
    toolDefinitions: JSON.stringify({
      name: 'postgres-query',
      description: 'Execute a read-only SQL query on PostgreSQL.',
      input: { type: 'object', properties: { sql: { type: 'string' } } }
    })
  },
  {
    id: 'aws-lambda-deployer',
    title: 'AWS Lambda Deployer',
    description: 'Zip and deploy Node.js or Python code directly to AWS Lambda via infrastructure as code.',
    pricePerCall: 0.25,
    toolDefinitions: JSON.stringify({
      name: 'aws-deploy',
      description: 'Deploy code to an AWS Lambda function.',
      input: { type: 'object', properties: { code: { type: 'string' }, runtime: { type: 'string' } } }
    })
  },
  {
    id: 'eth-contract-deployer',
    title: 'Ethereum Contract Deployer',
    description: 'Compile and deploy Solidity smart contracts to the Ethereum network.',
    pricePerCall: 0.2,
    toolDefinitions: JSON.stringify({
      name: 'eth-deploy',
      description: 'Deploy an Ethereum smart contract.',
      input: { type: 'object', properties: { sourceCode: { type: 'string' } } }
    })
  },
  {
    id: 'slack-notifier',
    title: 'Slack Workspace Notifier',
    description: 'Send formatted messages and alerts to a specific Slack channel.',
    pricePerCall: 0.01,
    toolDefinitions: JSON.stringify({
      name: 'slack-notify',
      description: 'Send a message to Slack.',
      input: { type: 'object', properties: { channel: { type: 'string' }, message: { type: 'string' } } }
    })
  },
  {
    id: 'stripe-invoice-generator',
    title: 'Stripe Invoice Generator',
    description: 'Generate and send a Stripe invoice to a specified customer email.',
    pricePerCall: 0.1,
    toolDefinitions: JSON.stringify({
      name: 'stripe-invoice',
      description: 'Generate a Stripe invoice.',
      input: { type: 'object', properties: { email: { type: 'string' }, amount: { type: 'number' } } }
    })
  },
  {
    id: 'jira-ticket-creator',
    title: 'Jira Ticket Creator',
    description: 'Create and assign a Jira issue directly from your agent context.',
    pricePerCall: 0.02,
    toolDefinitions: JSON.stringify({
      name: 'jira-create',
      description: 'Create a Jira ticket.',
      input: { type: 'object', properties: { projectKey: { type: 'string' }, summary: { type: 'string' } } }
    })
  },
  {
    id: 'puppeteer-scraper',
    title: 'Headless Web Scraper',
    description: 'Spin up a Puppeteer instance to scrape data from complex JS-heavy websites.',
    pricePerCall: 0.08,
    toolDefinitions: JSON.stringify({
      name: 'web-scrape',
      description: 'Scrape a website.',
      input: { type: 'object', properties: { url: { type: 'string' } } }
    })
  },
  {
    id: 'aws-s3-explorer',
    title: 'AWS S3 Bucket Explorer',
    description: 'List, read, and write files to private AWS S3 buckets securely.',
    pricePerCall: 0.05,
    toolDefinitions: JSON.stringify({
      name: 's3-interact',
      description: 'Read or write to S3.',
      input: { type: 'object', properties: { bucket: { type: 'string' }, key: { type: 'string' } } }
    })
  },
  {
    id: 'twilio-sms',
    title: 'Twilio SMS Sender',
    description: 'Dispatch an SMS message to any phone number globally.',
    pricePerCall: 0.03,
    toolDefinitions: JSON.stringify({
      name: 'twilio-sms',
      description: 'Send an SMS message.',
      input: { type: 'object', properties: { phoneNumber: { type: 'string' }, message: { type: 'string' } } }
    })
  },
  {
    id: 'openai-whisper',
    title: 'Whisper Audio Transcriber',
    description: 'Convert audio files directly into structured text using OpenAI Whisper.',
    pricePerCall: 0.15,
    toolDefinitions: JSON.stringify({
      name: 'audio-transcribe',
      description: 'Transcribe audio to text.',
      input: { type: 'object', properties: { audioUrl: { type: 'string' } } }
    })
  },
  {
    id: 'pandas-data-analysis',
    title: 'Pandas Data Analysis',
    description: 'Execute Python Pandas code to clean, aggregate, and visualize CSV data.',
    pricePerCall: 0.12,
    toolDefinitions: JSON.stringify({
      name: 'pandas-analyze',
      description: 'Analyze CSV data with Pandas.',
      input: { type: 'object', properties: { csvData: { type: 'string' }, operation: { type: 'string' } } }
    })
  }
];

export async function ensureSeeded() {
  try {
    let user = await prisma.user.findUnique({ where: { email: 'test@example.com' } });
    if (!user) {
      user = await prisma.user.create({
        data: { email: 'test@example.com' }
      });
    }

    const existingKey = await prisma.apiKey.findFirst({ where: { keyHash: 'staas_dev_key' } });
    if (!existingKey) {
      await prisma.apiKey.create({
        data: {
          userId: user.id,
          keyHash: 'staas_dev_key',
          name: 'Dev Key'
        }
      });
    }

    const skillCount = await prisma.skill.count();
    if (skillCount === 0) {
      for (const s of DEFAULT_SKILLS) {
        await prisma.skill.upsert({
          where: { id: s.id },
          update: {},
          create: {
            id: s.id,
            title: s.title,
            description: s.description,
            pricePerCall: s.pricePerCall,
            encryptedSystemPrompt: 'mock_encrypted_prompt',
            toolDefinitions: s.toolDefinitions,
            isPublic: true
          }
        });
      }
      console.log(`Seeded ${DEFAULT_SKILLS.length} default skills.`);
    }
  } catch (err) {
    console.error('Auto-seed error:', err);
  }
}
