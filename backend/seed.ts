import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  
  const user = await prisma.user.create({
    data: {
      email: 'test@example.com'
    }
  });

  const apiKey = await prisma.apiKey.create({
    data: {
      userId: user.id,
      keyHash: 'staas_dev_key',
      name: 'Dev Key'
    }
  });

  const skill = await prisma.skill.create({
    data: {
      id: 'solana-audit',
      title: 'Solana Smart Contract Auditor',
      encryptedSystemPrompt: 'mock_encrypted_prompt'
    }
  });

  await prisma.entitlement.create({
    data: {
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
