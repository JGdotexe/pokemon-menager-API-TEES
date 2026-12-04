import { ReleasePokemonUseCase } from '@application/useCases/releasePokemon';
import { Pokemon } from '@domain/entities/pokemon';
import { AppError } from '@domain/errors/app.error';
import { NotFoundError } from '@domain/errors/notFound.error';
import { InMemoryPokemonRepository } from '../mocks/inMemoryPokemon.repository';

describe('ReleasePokemonUseCase (Unit)', () => {
  let pokemonRepository: InMemoryPokemonRepository;
  let sut: ReleasePokemonUseCase;

  beforeEach(async () => {
    pokemonRepository = new InMemoryPokemonRepository();
    sut = new ReleasePokemonUseCase(pokemonRepository);

    await pokemonRepository.create(
      new Pokemon({
        id: 'cap-1',
        name: 'Pikachu',
        type: 'Electric',
        hp: 35,
        attack: 55,
        defense: 40,
        trainerId: 'trainer-1',
      }),
    );
  });

  it('deve soltar o Pokémon quando pertencer ao treinador autenticado', async () => {
    await sut.execute({ captureId: 'cap-1', trainerId: 'trainer-1' });
    expect(pokemonRepository.items).toHaveLength(0);
  });

  it('deve lançar AppError 403 quando outro treinador tentar soltar o Pokémon', async () => {
    await expect(
      sut.execute({ captureId: 'cap-1', trainerId: 'trainer-2' }),
    ).rejects.toMatchObject({ statusCode: 403 });

    expect(pokemonRepository.items).toHaveLength(1);
  });

  it('deve lançar NotFoundError quando o Pokémon não existir', async () => {
    await expect(
      sut.execute({ captureId: 'nao-existe', trainerId: 'trainer-1' }),
    ).rejects.toBeInstanceOf(NotFoundError);
  });

  it('deve manter instância de AppError no erro de permissão', async () => {
    await expect(
      sut.execute({ captureId: 'cap-1', trainerId: 'outro' }),
    ).rejects.toBeInstanceOf(AppError);
  });
});
