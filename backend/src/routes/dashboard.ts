import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { resolveRequestUser } from './auth';

const router = Router();
const prisma = new PrismaClient();

// GET /api/dashboard - Aggregated metrics & recent activity
router.get('/dashboard', async (req, res) => {
  try {
    const [totalExecutions, activeSkills, latencyAgg, recentLogs] = await Promise.all([
      prisma.executionLog.count(),
      prisma.skill.count({ where: { isPublic: true } }),
      prisma.executionLog.aggregate({
        _avg: { latencyMs: true }
      }),
      prisma.executionLog.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: {
          skill: {
            select: { id: true, title: true }
          }
        }
      })
    ]);

    return res.json({
      totalExecutions,
      activeSkills,
      avgLatencyMs: Math.round(latencyAgg._avg.latencyMs ?? 0),
      successRate: totalExecutions > 0 ? 100 : 100,
      recentLogs: recentLogs.map((log) => ({
        id: log.id,
        skillId: log.skillId ?? 'unknown',
        skillTitle: log.skill?.title ?? log.skillId ?? 'Unknown Skill',
        executionType: log.executionType ?? 'api',
        latencyMs: log.latencyMs ?? 0,
        createdAt: log.createdAt
      }))
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    return res.status(500).json({ error: 'Failed to load dashboard stats' });
  }
});

// GET /api/billing - Current usage & cost breakdown
router.get('/billing', async (req, res) => {
  try {
    const user = await resolveRequestUser(req);
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const logs = await prisma.executionLog.findMany({
      where: {
        createdAt: { gte: startOfMonth },
        ...(user ? { userId: user.id } : {})
      },
      include: {
        skill: {
          select: { id: true, title: true, pricePerCall: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    const bySkillMap = new Map<string, { skillId: string; title: string; calls: number; cost: number }>();
    let executionCost = 0;

    for (const log of logs) {
      const skillId = log.skillId ?? 'unknown';
      const title = log.skill?.title ?? skillId;
      const price = log.skill?.pricePerCall ? Number(log.skill.pricePerCall) : 0;
      executionCost += price;

      const existing = bySkillMap.get(skillId);
      if (existing) {
        existing.calls += 1;
        existing.cost += price;
      } else {
        bySkillMap.set(skillId, { skillId, title, calls: 1, cost: price });
      }
    }

    return res.json({
      planName: 'Developer Pay-As-You-Go',
      basePlanCost: 0,
      executionCount: logs.length,
      executionCost: Number(executionCost.toFixed(4)),
      estimatedTotal: Number(executionCost.toFixed(4)),
      breakdown: Array.from(bySkillMap.values()).map((item) => ({
        ...item,
        cost: Number(item.cost.toFixed(4))
      }))
    });
  } catch (error) {
    console.error('Billing error:', error);
    return res.status(500).json({ error: 'Failed to load billing summary' });
  }
});

export default router;
