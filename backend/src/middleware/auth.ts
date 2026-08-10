import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
  apiKeyRecord?: any;
}

export const requireApiKey = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const apiKeyHeader = req.headers['x-api-key'];

  if (!apiKeyHeader || typeof apiKeyHeader !== 'string') {
    return res.status(401).json({ error: 'Missing or invalid API key' });
  }

  try {
    // Validate the API key against the database
    const keyRecord = await prisma.apiKey.findFirst({
      where: { keyHash: apiKeyHeader },
      include: { user: true }
    });

    if (!keyRecord) {
      return res.status(401).json({ error: 'Invalid API key' });
    }

    // Attach the user and key record to the request for downstream use
    req.user = keyRecord.user;
    req.apiKeyRecord = keyRecord;

    next();
  } catch (error) {
    console.error('Auth Middleware Error:', error);
    res.status(500).json({ error: 'Internal server error during authentication' });
  }
};
