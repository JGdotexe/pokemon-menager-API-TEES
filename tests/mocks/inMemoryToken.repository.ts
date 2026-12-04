import { randomUUID } from 'crypto';
import {
  ITokenRepository,
  RefreshTokenData,
} from '@domain/repositories/token.repository';

export class InMemoryTokenRepository implements ITokenRepository {
  public refreshTokens: RefreshTokenData[] = [];
  public blacklist: Set<string> = new Set();

  async createRefreshToken(
    trainerId: string,
    token: string,
    expiresIn: Date,
  ): Promise<RefreshTokenData> {
    await this.deleteRefreshTokenByTrainerId(trainerId);

    const record: RefreshTokenData = {
      id: randomUUID(),
      trainerId,
      token,
      expiresIn,
    };

    this.refreshTokens.push(record);
    return record;
  }

  async findRefreshToken(token: string): Promise<RefreshTokenData | null> {
    return this.refreshTokens.find((item) => item.token === token) || null;
  }

  async deleteRefreshTokenByTrainerId(trainerId: string): Promise<void> {
    this.refreshTokens = this.refreshTokens.filter(
      (item) => item.trainerId !== trainerId,
    );
  }

  async invalidateToken(token: string, _ttlInSeconds: number): Promise<void> {
    this.blacklist.add(token);
  }

  async isTokenInvalidated(token: string): Promise<boolean> {
    return this.blacklist.has(token);
  }
}
