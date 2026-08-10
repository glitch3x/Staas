const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
prisma.skill.findMany().then(console.log).finally(() => prisma.$disconnect());
