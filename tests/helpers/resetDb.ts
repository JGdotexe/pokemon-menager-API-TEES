import { prisma } from '@infrastructure/database/prisma/client';

export async function resetDatabase(): Promise<void> {
  await prisma.$transaction([
    prisma.pokemon.deleteMany(),
    prisma.refreshToken.deleteMany(),
    prisma.trainer.deleteMany(),
  ]);
}
