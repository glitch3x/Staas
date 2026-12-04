import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';
import { resolveRequestUser } from './auth';

const router = Router();
const prisma = new PrismaClient();

// GET /api/keys - List API keys for the current user
router.get('/', async (req, res) => {
  try {
    const user = await resolveRequestUser(req);
    if (!user) {
      return res.json([]);
    }

    const keys = await prisma.apiKey.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        keyHash: true,
        createdAt: true
      }
    });

    return res.json(keys);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch API keys' });
  }
});

// POST /api/keys - Create a new API key
router.post('/', async (req, res) => {
  const { name } = req.body;
  try {
    const user = await resolveRequestUser(req);
    if (!user) {
      return res.status(401).json({ error: 'No active user found. Please sign in first.' });
    }

    const keyHash = `staas_live_${crypto.randomBytes(16).toString('hex')}`;
    const created = await prisma.apiKey.create({
      data: {
        userId: user.id,
        name: name && typeof name === 'string' && name.trim() ? name.trim() : 'Secret Key',
        keyHash
      },
      select: {
        id: true,
        name: true,
        keyHash: true,
        createdAt: true
      }
    });

    return res.status(201).json(created);
  } catch (error) {
    console.error('Create key error:', error);
    return res.status(500).json({ error: 'Failed to create API key' });
  }
});

// DELETE /api/keys/:id - Revoke an API key
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const user = await resolveRequestUser(req);
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const existing = await prisma.apiKey.findFirst({
      where: { id, userId: user.id }
    });

    if (!existing) {
      return res.status(404).json({ error: 'API key not found' });
    }

    await prisma.apiKey.delete({ where: { id } });
    return res.json({ message: 'API key revoked' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to revoke API key' });
  }
});

export default router;
