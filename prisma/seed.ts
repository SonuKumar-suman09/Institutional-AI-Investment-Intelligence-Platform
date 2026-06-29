import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('password123', 10);

  const user = await prisma.user.upsert({
    where: { email: 'demo@investiq.local' },
    update: {},
    create: {
      email: 'demo@investiq.local',
      name: 'Demo User',
      password,
      role: 'admin',
    },
  });

  await prisma.report.createMany({
    data: [
      {
        title: 'Demo - Apple Inc. Analysis',
        company: 'Apple',
        content: JSON.stringify({ stub: true, summary: 'Sample analysis content' }),
        authorId: user.id,
      },
    ],
  });

  console.log('Seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
