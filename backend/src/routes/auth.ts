import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';

const router = Router();
const prisma = new PrismaClient();

export async function resolveRequestUser(req: any) {
  const apiKeyHeader = req.headers['x-api-key'];
  if (apiKeyHeader && typeof apiKeyHeader === 'string') {
    const keyRecord = await prisma.apiKey.findFirst({
      where: { keyHash: apiKeyHeader },
      include: { user: true }
    });
    if (keyRecord) return keyRecord.user;
  }

  const userIdHeader = req.headers['x-user-id'];
  if (userIdHeader && typeof userIdHeader === 'string') {
    const user = await prisma.user.findUnique({ where: { id: userIdHeader } });
    if (user) return user;
  }

  // Fallback to default dev user if present
  return prisma.user.findFirst({ orderBy: { createdAt: 'asc' } });
}

// POST /api/auth/login - Sign in or create account by email
router.post('/login', async (req, res) => {
  const { email } = req.body;
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid email is required' });
  }

  const normalizedEmail = email.trim().toLowerCase();

  try {
    let user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
      include: { apiKeys: { orderBy: { createdAt: 'asc' } } }
    });

    if (!user) {
      const generatedKey = `staas_live_${crypto.randomBytes(16).toString('hex')}`;
      user = await prisma.user.create({
        data: {
          email: normalizedEmail,
          apiKeys: {
            create: {
              name: 'Default Key',
              keyHash: generatedKey
            }
          }
        },
        include: { apiKeys: { orderBy: { createdAt: 'asc' } } }
      });
    } else if (user.apiKeys.length === 0) {
      const generatedKey = `staas_live_${crypto.randomBytes(16).toString('hex')}`;
      const newKey = await prisma.apiKey.create({
        data: {
          userId: user.id,
          name: 'Default Key',
          keyHash: generatedKey
        }
      });
      user.apiKeys.push(newKey);
    }

    return res.json({
      user: {
        id: user.id,
        email: user.email,
        createdAt: user.createdAt
      },
      apiKey: user.apiKeys[0]?.keyHash ?? null
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ error: 'Failed to sign in' });
  }
});

// GET /api/auth/me
router.get('/me', async (req, res) => {
  try {
    const user = await resolveRequestUser(req);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    return res.json({
      id: user.id,
      email: user.email,
      createdAt: user.createdAt
    });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch user profile' });
  }
});

// PATCH /api/auth/me
router.patch('/me', async (req, res) => {
  const { email } = req.body;
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid email is required' });
  }

  try {
    const user = await resolveRequestUser(req);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const updated = await prisma.user.update({
      where: { id: user.id },
      data: { email: email.trim().toLowerCase() }
    });

    return res.json({
      id: updated.id,
      email: updated.email,
      createdAt: updated.createdAt
    });
  } catch (error: any) {
    if (error.code === 'P2002') {
      return res.status(409).json({ error: 'Email is already in use' });
    }
    return res.status(500).json({ error: 'Failed to update profile' });
  }
});

// DELETE /api/auth/me
router.delete('/me', async (req, res) => {
  try {
    const user = await resolveRequestUser(req);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    await prisma.user.delete({ where: { id: user.id } });
    return res.json({ message: 'Account deleted' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete account' });
  }
});

export default router;
