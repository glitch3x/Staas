import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';

const router = Router();
const prisma = new PrismaClient();

// In a real production app, this would be injected via env variables.
const ENCRYPTION_KEY = crypto.scryptSync('staas_super_secret_master_key', 'salt', 32);
const ALGORITHM = 'aes-256-cbc';

function encrypt(text: string): string {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(ALGORITHM, ENCRYPTION_KEY, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return `${iv.toString('hex')}:${encrypted}`;
}

export function decrypt(encryptedData: string): string {
  const parts = encryptedData.split(':');
  const iv = Buffer.from(parts[0], 'hex');
  const encryptedText = parts[1];
  const decipher = crypto.createDecipheriv(ALGORITHM, ENCRYPTION_KEY, iv);
  let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}

// POST /api/skills - Create a new skill
router.post('/', async (req, res) => {
  const { id, title, description, pricePerCall, systemPrompt, toolDefinitions } = req.body;

  if (!id || !title || !systemPrompt) {
    return res.status(400).json({ error: 'Missing required fields (id, title, systemPrompt)' });
  }

  try {
    // Encrypt the creator's IP (system prompt) before storing it in the database
    const encryptedSystemPrompt = encrypt(systemPrompt);

    const skill = await prisma.skill.create({
      data: {
        id,
        title,
        description,
        pricePerCall: pricePerCall ? parseFloat(pricePerCall) : 0,
        encryptedSystemPrompt,
        toolDefinitions,
        isPublic: true
      }
    });

    return res.status(201).json({
      message: 'Skill created successfully',
      skillId: skill.id
    });
  } catch (error: any) {
    console.error('Error creating skill:', error);
    if (error.code === 'P2002') {
      return res.status(409).json({ error: 'A skill with this ID already exists.' });
    }
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/skills - List public skills
router.get('/', async (req, res) => {
  try {
    const skills = await prisma.skill.findMany({
      where: { isPublic: true },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        title: true,
        description: true,
        pricePerCall: true,
        toolDefinitions: true,
        createdAt: true,
        _count: {
          select: { executionLogs: true }
        }
      }
      // Note: We intentionally do NOT select encryptedSystemPrompt here!
    });
    return res.json(skills);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch skills' });
  }
});

// GET /api/skills/:id - Get single public skill details
router.get('/:id', async (req, res) => {
  try {
    const skill = await prisma.skill.findUnique({
      where: { id: req.params.id },
      select: {
        id: true,
        title: true,
        description: true,
        pricePerCall: true,
        toolDefinitions: true,
        isPublic: true,
        createdAt: true,
        _count: {
          select: { executionLogs: true }
        }
      }
    });
    if (!skill) {
      return res.status(404).json({ error: 'Skill not found' });
    }
    return res.json(skill);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch skill' });
  }
});

// DELETE /api/skills/:id - Delete a skill
router.delete('/:id', async (req, res) => {
  try {
    const existing = await prisma.skill.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      return res.status(404).json({ error: 'Skill not found' });
    }
    await prisma.skill.delete({ where: { id: req.params.id } });
    return res.json({ message: 'Skill deleted' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete skill' });
  }
});

export default router;
