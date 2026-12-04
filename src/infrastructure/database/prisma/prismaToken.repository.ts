import {
  ITokenRepository,
  RefreshTokenData,
} from '@domain/repositories/token.repository';
import { prisma } from './client';

export class PrismaTokenRepository implements ITokenRepository {
  private static blacklist = new Set<string>();

  async createRefreshToken(
    trainerId: string,
    token: string,
    expiresIn: Date,
  ): Promise<RefreshTokenData> {
    await this.deleteRefreshTokenByTrainerId(trainerId);

    const refreshToken = await prisma.refreshToken.create({
      data: {
        trainerId,
        token,
        expiresIn,
      },
    });

    return refreshToken;
  }

  async findRefreshToken(token: string): Promise<RefreshTokenData | null> {
    return prisma.refreshToken.findUnique({
      where: { token },
    });
  }

  async deleteRefreshTokenByTrainerId(trainerId: string): Promise<void> {
    await prisma.refreshToken.deleteMany({
      where: { trainerId },
    });
  }

  async invalidateToken(token: string, ttlInSeconds: number): Promise<void> {
    PrismaTokenRepository.blacklist.add(token);

    const timer = setTimeout(() => {
      PrismaTokenRepository.blacklist.delete(token);
    }, ttlInSeconds * 1000);

    // Evita que o timer segure o processo aberto no encerramento ou nos testes
    if (typeof timer.unref === 'function') {
      timer.unref();
    }
  }

  async isTokenInvalidated(token: string): Promise<boolean> {
    return PrismaTokenRepository.blacklist.has(token);
  }
}
