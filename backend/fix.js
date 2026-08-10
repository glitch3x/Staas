const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
prisma.skill.update({where: {id: 'solana-audit'}, data: {isPublic: true}}).then(() => console.log('Fixed')).finally(() => prisma.$disconnect());
