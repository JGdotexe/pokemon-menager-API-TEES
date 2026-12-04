import { randomUUID } from 'crypto';
import jwt from 'jsonwebtoken';
import { ITokenRepository } from '@domain/repositories/token.repository';
import { ITrainerRepository } from '@domain/repositories/trainer.repository';
import { UnauthorizedError } from '@domain/errors/unauthorized.error';
import { env } from '@infrastructure/config/env';

export interface RefreshTokenInput {
  refreshToken: string;
}

export interface RefreshTokenResponse {
  token: string;
  refreshToken: string;
}

export class RefreshTokenUseCase {
  constructor(
    private tokenRepository: ITokenRepository,
    private trainerRepository: ITrainerRepository,
  ) {}

  async execute({
    refreshToken,
  }: RefreshTokenInput): Promise<RefreshTokenResponse> {
    const storedToken =
      await this.tokenRepository.findRefreshToken(refreshToken);

    if (!storedToken) {
      throw new UnauthorizedError('Refresh Token inválido');
    }

    if (new Date() > storedToken.expiresIn) {
      await this.tokenRepository.deleteRefreshTokenByTrainerId(
        storedToken.trainerId,
      );
      throw new UnauthorizedError(
        'Refresh Token expirado. Faça login novamente.',
      );
    }

    const trainer = await this.trainerRepository.findById(
      storedToken.trainerId,
    );

    if (!trainer) {
      throw new UnauthorizedError('Treinador não encontrado');
    }

    const newToken = jwt.sign({ role: trainer.role }, env.JWT_SECRET, {
      subject: trainer.id,
      expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn'],
    });

    const newRefreshToken = randomUUID();
    const expiresDate = new Date();
    expiresDate.setDate(expiresDate.getDate() + 7);

    await this.tokenRepository.createRefreshToken(
      trainer.id,
      newRefreshToken,
      expiresDate,
    );

    return {
      token: newToken,
      refreshToken: newRefreshToken,
    };
  }
}
