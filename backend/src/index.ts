import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import executeRouter from './routes/execute';
import skillsRouter from './routes/skills';
import { requireApiKey, AuthenticatedRequest } from './middleware/auth';

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Basic health check route
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'StaaS Backend API' });
});

// Placeholder for Auth routes
app.post('/api/auth/login', (req, res) => {
  res.json({ message: 'Login endpoint' });
});

// Skills Registry API (Creator Studio)
app.use('/api/skills', skillsRouter);

// Sandbox Execution Engine Integration
app.use('/api/execute', executeRouter);

// Get API Keys for the authenticated user
app.get('/api/keys', requireApiKey, async (req: AuthenticatedRequest, res: any) => {
  try {
    const keys = await prisma.apiKey.findMany({
      where: { userId: req.user!.id },
      select: {
        id: true,
        name: true,
        keyHash: true, // In production, never return full keys, only partial
        createdAt: true
      }
    });
    res.json(keys);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch API keys' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server ready at: http://localhost:${PORT}`);
});
