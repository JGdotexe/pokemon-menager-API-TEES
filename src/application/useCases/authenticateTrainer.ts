import { randomUUID } from 'crypto';
import jwt from 'jsonwebtoken';
import { PublicTrainerDTO } from '@domain/entities/trainer';
import { ITrainerRepository } from '@domain/repositories/trainer.repository';
import { IHashProvider } from '@domain/providers/hash.provider';
import { ITokenRepository } from '@domain/repositories/token.repository';
import { UnauthorizedError } from '@domain/errors/unauthorized.error';
import { env } from '@infrastructure/config/env';

export interface AuthenticateTrainerInput {
  email: string;
  password: string;
}

export interface AuthenticateTrainerResponse {
  trainer: PublicTrainerDTO;
  token: string;
  refreshToken: string;
}

export class AuthenticateTrainerUseCase {
  constructor(
    private trainerRepository: ITrainerRepository,
    private hashProvider: IHashProvider,
    private tokenRepository: ITokenRepository,
  ) {}

  async execute({
    email,
    password,
  }: AuthenticateTrainerInput): Promise<AuthenticateTrainerResponse> {
    const emailNormalized = email.trim().toLowerCase();
    const trainer = await this.trainerRepository.findByEmail(emailNormalized);

    if (!trainer) {
      throw new UnauthorizedError('Credenciais inválidas');
    }

    const passwordMatched = await this.hashProvider.compareHash(
      password,
      trainer.password,
    );

    if (!passwordMatched) {
      throw new UnauthorizedError('Credenciais inválidas');
    }

    const token = jwt.sign({ role: trainer.role }, env.JWT_SECRET, {
      subject: trainer.id,
      expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn'],
    });

    const refreshToken = randomUUID();
    const expiresDate = new Date();
    expiresDate.setDate(expiresDate.getDate() + 7);

    await this.tokenRepository.createRefreshToken(
      trainer.id,
      refreshToken,
      expiresDate,
    );

    return {
      trainer: trainer.toJSON(),
      token,
      refreshToken,
    };
  }
}
