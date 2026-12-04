import { CreateTrainerUseCase } from '@application/useCases/createTrainer';
import { ConflictError } from '@domain/errors/conflict.error';
import { InMemoryTrainerRepository } from '../mocks/inMemoryTrainer.repository';
import { FakeHashProvider } from '../mocks/fakeHash.provider';

describe('CreateTrainerUseCase (Unit)', () => {
  let trainerRepository: InMemoryTrainerRepository;
  let hashProvider: FakeHashProvider;
  let sut: CreateTrainerUseCase;

  beforeEach(() => {
    trainerRepository = new InMemoryTrainerRepository();
    hashProvider = new FakeHashProvider();
    sut = new CreateTrainerUseCase(trainerRepository, hashProvider);
  });

  it('deve cadastrar um treinador com senha hasheada e papel TRAINER por padrão', async () => {
    const trainer = await sut.execute({
      name: 'Ash Ketchum',
      email: 'Ash@Pallet.com',
      city: 'Pallet Town',
      password: 'pikachu123',
    });

    expect(trainer).toHaveProperty('id');
    expect(trainer.email).toBe('ash@pallet.com');
    expect(trainer.password).toBe('hashed_pikachu123');
    expect(trainer.role).toBe('TRAINER');
    expect(trainer.toJSON()).not.toHaveProperty('password');
    expect(trainerRepository.items).toHaveLength(1);
  });

  it('deve lançar ConflictError quando o e-mail já estiver cadastrado', async () => {
    await sut.execute({
      name: 'Gary Oak',
      email: 'gary@pallet.com',
      city: 'Pallet Town',
      password: 'eevee123',
    });

    await expect(
      sut.execute({
        name: 'Gary Clone',
        email: 'gary@pallet.com',
        city: 'Pallet Town',
        password: 'outraSenha',
      }),
    ).rejects.toBeInstanceOf(ConflictError);
  });
});
