import { PrismaTrainerRepository } from '@infrastructure/database/prisma/prismaTrainer.repository';
import { PrismaTokenRepository } from '@infrastructure/database/prisma/prismaToken.repository';
import { BcryptHashProvider } from '@infrastructure/providers/bcryptHash.provider';
import { CreateTrainerUseCase } from '@application/useCases/createTrainer';
import { AuthenticateTrainerUseCase } from '@application/useCases/authenticateTrainer';
import { RefreshTokenUseCase } from '@application/useCases/refreshToken';
import { AuthController } from '@infrastructure/http/controllers/auth.controller';

export function makeAuthController(): AuthController {
  const trainerRepository = new PrismaTrainerRepository();
  const tokenRepository = new PrismaTokenRepository();
  const hashProvider = new BcryptHashProvider();

  const createTrainerUseCase = new CreateTrainerUseCase(
    trainerRepository,
    hashProvider,
  );
  const authenticateTrainerUseCase = new AuthenticateTrainerUseCase(
    trainerRepository,
    hashProvider,
    tokenRepository,
  );
  const refreshTokenUseCase = new RefreshTokenUseCase(
    tokenRepository,
    trainerRepository,
  );

  return new AuthController(
    createTrainerUseCase,
    authenticateTrainerUseCase,
    refreshTokenUseCase,
    tokenRepository,
  );
}
