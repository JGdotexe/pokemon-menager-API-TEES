import { CapturePokemonUseCase } from '@application/useCases/capturePokemon';
import { Trainer } from '@domain/entities/trainer';
import { ConflictError } from '@domain/errors/conflict.error';
import { NotFoundError } from '@domain/errors/notFound.error';
import { InMemoryPokemonRepository } from '../mocks/inMemoryPokemon.repository';
import { InMemoryTrainerRepository } from '../mocks/inMemoryTrainer.repository';
import { FakePokeApiGateway } from '../mocks/fakePokeApi.gateway';

describe('CapturePokemonUseCase (Unit)', () => {
  let pokemonRepository: InMemoryPokemonRepository;
  let trainerRepository: InMemoryTrainerRepository;
  let pokeApiGateway: FakePokeApiGateway;
  let sut: CapturePokemonUseCase;

  beforeEach(async () => {
    pokemonRepository = new InMemoryPokemonRepository();
    trainerRepository = new InMemoryTrainerRepository();
    pokeApiGateway = new FakePokeApiGateway();
    sut = new CapturePokemonUseCase(
      pokemonRepository,
      trainerRepository,
      pokeApiGateway,
    );

    await trainerRepository.create(
      new Trainer({
        id: 'trainer-1',
        name: 'Ash Ketchum',
        email: 'ash@kanto.com',
        city: 'Pallet Town',
        password: 'hashed_password',
      }),
    );
  });

  it('deve capturar um Pokémon com dados da PokéAPI e associar ao treinador', async () => {
    const pokemon = await sut.execute({
      trainerId: 'trainer-1',
      name: 'pikachu',
    });

    expect(pokemon).toHaveProperty('id');
    expect(pokemon.name).toBe('PIKACHU');
    expect(pokemon.trainerId).toBe('trainer-1');
    expect(pokemonRepository.items).toHaveLength(1);
  });

  it('deve impedir capturar mais de 6 Pokémons lançando ConflictError', async () => {
    const names = [
      'pikachu',
      'charmander',
      'squirtle',
      'bulbasaur',
      'pidgeotto',
      'butterfree',
    ];

    for (const name of names) {
      await sut.execute({ trainerId: 'trainer-1', name });
    }

    expect(pokemonRepository.items).toHaveLength(6);

    await expect(
      sut.execute({ trainerId: 'trainer-1', name: 'snorlax' }),
    ).rejects.toBeInstanceOf(ConflictError);

    expect(pokemonRepository.items).toHaveLength(6);
  });

  it('deve lançar NotFoundError se o treinador não existir', async () => {
    await expect(
      sut.execute({ trainerId: 'inexistente', name: 'pikachu' }),
    ).rejects.toBeInstanceOf(NotFoundError);
  });

  it('deve lançar NotFoundError se o Pokémon não existir na PokéAPI', async () => {
    await expect(
      sut.execute({ trainerId: 'trainer-1', name: 'missingno' }),
    ).rejects.toBeInstanceOf(NotFoundError);
  });
});
