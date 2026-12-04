import { RefreshTokenUseCase } from '@application/useCases/refreshToken';
import { Trainer } from '@domain/entities/trainer';
import { UnauthorizedError } from '@domain/errors/unauthorized.error';
import { InMemoryTokenRepository } from '../mocks/inMemoryToken.repository';
import { InMemoryTrainerRepository } from '../mocks/inMemoryTrainer.repository';

describe('RefreshTokenUseCase (Unit)', () => {
  let tokenRepository: InMemoryTokenRepository;
  let trainerRepository: InMemoryTrainerRepository;
  let sut: RefreshTokenUseCase;

  beforeEach(async () => {
    tokenRepository = new InMemoryTokenRepository();
    trainerRepository = new InMemoryTrainerRepository();
    sut = new RefreshTokenUseCase(tokenRepository, trainerRepository);

    await trainerRepository.create(
      new Trainer({
        id: 'trainer-1',
        name: 'Lance',
        email: 'lance@indigo.com',
        city: 'Blackthorn',
        password: 'hashed_password',
        role: 'GYM_LEADER',
      }),
    );
  });

  it('deve emitir um novo par de tokens rotacionando o refresh token', async () => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 7);
    await tokenRepository.createRefreshToken(
      'trainer-1',
      'valid-refresh',
      futureDate,
    );

    const response = await sut.execute({ refreshToken: 'valid-refresh' });

    expect(response.token).toBeDefined();
    expect(response.refreshToken).not.toBe('valid-refresh');
    expect(tokenRepository.refreshTokens).toHaveLength(1);
  });

  it('deve lançar UnauthorizedError se o refresh token não existir', async () => {
    await expect(
      sut.execute({ refreshToken: 'inexistente' }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('deve lançar UnauthorizedError e remover o token expirado', async () => {
    const pastDate = new Date();
    pastDate.setMinutes(pastDate.getMinutes() - 5);
    await tokenRepository.createRefreshToken(
      'trainer-1',
      'expired-refresh',
      pastDate,
    );

    await expect(
      sut.execute({ refreshToken: 'expired-refresh' }),
    ).rejects.toBeInstanceOf(UnauthorizedError);

    expect(tokenRepository.refreshTokens).toHaveLength(0);
  });
});
