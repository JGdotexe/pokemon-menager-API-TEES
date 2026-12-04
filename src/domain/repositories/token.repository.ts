export interface RefreshTokenData {
  id: string;
  token: string;
  trainerId: string;
  expiresIn: Date;
}

export interface ITokenRepository {
  createRefreshToken(
    trainerId: string,
    token: string,
    expiresIn: Date,
  ): Promise<RefreshTokenData>;
  findRefreshToken(token: string): Promise<RefreshTokenData | null>;
  deleteRefreshTokenByTrainerId(trainerId: string): Promise<void>;
  invalidateToken(token: string, ttlInSeconds: number): Promise<void>;
  isTokenInvalidated(token: string): Promise<boolean>;
}
