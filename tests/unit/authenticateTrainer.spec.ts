import { AuthenticateTrainerUseCase } from '@application/useCases/authenticateTrainer';
import { Trainer } from '@domain/entities/trainer';
import { UnauthorizedError } from '@domain/errors/unauthorized.error';
import { InMemoryTrainerRepository } from '../mocks/inMemoryTrainer.repository';
import { InMemoryTokenRepository } from '../mocks/inMemoryToken.repository';
import { FakeHashProvider } from '../mocks/fakeHash.provider';

describe('AuthenticateTrainerUseCase (Unit)', () => {
  let trainerRepository: InMemoryTrainerRepository;
  let tokenRepository: InMemoryTokenRepository;
  let hashProvider: FakeHashProvider;
  let sut: AuthenticateTrainerUseCase;

  beforeEach(async () => {
    trainerRepository = new InMemoryTrainerRepository();
    tokenRepository = new InMemoryTokenRepository();
    hashProvider = new FakeHashProvider();
    sut = new AuthenticateTrainerUseCase(
      trainerRepository,
      hashProvider,
      tokenRepository,
    );

    const hashedPassword = await hashProvider.generateHash('pikachu123');
    await trainerRepository.create(
      new Trainer({
        id: 'trainer-1',
        name: 'Ash Ketchum',
        email: 'ash@kanto.com',
        city: 'Pallet Town',
        password: hashedPassword,
        role: 'TRAINER',
      }),
    );
  });

  it('deve autenticar com credenciais válidas e retornar token, refreshToken e treinador sem senha', async () => {
    const result = await sut.execute({
      email: 'ash@kanto.com',
      password: 'pikachu123',
    });

    expect(result.token).toBeDefined();
    expect(result.refreshToken).toBeDefined();
    expect(result.trainer.email).toBe('ash@kanto.com');
    expect(result.trainer).not.toHaveProperty('password');
    expect(tokenRepository.refreshTokens).toHaveLength(1);
  });

  it('deve lançar UnauthorizedError se o e-mail não existir', async () => {
    await expect(
      sut.execute({
        email: 'naoexiste@kanto.com',
        password: 'pikachu123',
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });

  it('deve lançar UnauthorizedError se a senha estiver incorreta', async () => {
    await expect(
      sut.execute({
        email: 'ash@kanto.com',
        password: 'senhaErrada',
      }),
    ).rejects.toBeInstanceOf(UnauthorizedError);
  });
});
