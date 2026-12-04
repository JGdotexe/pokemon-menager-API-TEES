import { UpdateTrainerRoleUseCase } from '@application/useCases/updateTrainerRole';
import { GetTrainerTeamUseCase } from '@application/useCases/getTrainerTeam';
import { SearchPokedexUseCase } from '@application/useCases/searchPokedex';
import { CreatePokemonUseCase } from '@application/useCases/createPokemon';
import { ListPokemonsUseCase } from '@application/useCases/listPokemons';
import { GetPokemonByIdUseCase } from '@application/useCases/getPokemonById';
import { UpdatePokemonUseCase } from '@application/useCases/updatePokemon';
import { DeletePokemonUseCase } from '@application/useCases/deletePokemon';
import { Trainer } from '@domain/entities/trainer';
import { Pokemon } from '@domain/entities/pokemon';
import { AppError } from '@domain/errors/app.error';
import { NotFoundError } from '@domain/errors/notFound.error';
import { InMemoryTrainerRepository } from '../mocks/inMemoryTrainer.repository';
import { InMemoryPokemonRepository } from '../mocks/inMemoryPokemon.repository';
import { FakePokeApiGateway } from '../mocks/fakePokeApi.gateway';

describe('Demais Use Cases e Entidades (Unit)', () => {
  it('UpdateTrainerRoleUseCase deve atualizar o role e lançar NotFoundError se não existir', async () => {
    const trainerRepo = new InMemoryTrainerRepository();
    const sut = new UpdateTrainerRoleUseCase(trainerRepo);

    await trainerRepo.create(
      new Trainer({
        id: 't-1',
        name: 'Brock',
        email: 'brock@pewter.com',
        city: 'Pewter',
        password: 'hashed_password',
      }),
    );

    const updated = await sut.execute({ trainerId: 't-1', role: 'GYM_LEADER' });
    expect(updated.role).toBe('GYM_LEADER');

    await expect(
      sut.execute({ trainerId: 'nao-existe', role: 'GYM_LEADER' }),
    ).rejects.toBeInstanceOf(NotFoundError);
  });

  it('GetTrainerTeamUseCase deve retornar o time do treinador ou NotFoundError', async () => {
    const trainerRepo = new InMemoryTrainerRepository();
    const pokemonRepo = new InMemoryPokemonRepository();
    const sut = new GetTrainerTeamUseCase(pokemonRepo, trainerRepo);

    await trainerRepo.create(
      new Trainer({
        id: 't-1',
        name: 'Misty',
        email: 'misty@cerulean.com',
        city: 'Cerulean',
        password: 'hashed_password',
      }),
    );
    await pokemonRepo.create(
      new Pokemon({
        id: 'p-1',
        name: 'Staryu',
        type: 'Water',
        hp: 30,
        attack: 45,
        defense: 55,
        trainerId: 't-1',
      }),
    );

    const team = await sut.execute('t-1');
    expect(team).toHaveLength(1);
    expect(team[0].name).toBe('Staryu');

    await expect(sut.execute('inexistente')).rejects.toBeInstanceOf(
      NotFoundError,
    );
  });

  it('SearchPokedexUseCase deve consultar o gateway e lançar NotFoundError quando não achar', async () => {
    const gateway = new FakePokeApiGateway();
    const sut = new SearchPokedexUseCase(gateway);

    const pika = await sut.execute({ name: 'pikachu' });
    expect(pika.name).toBe('PIKACHU');

    await expect(sut.execute({ name: 'missingno' })).rejects.toBeInstanceOf(
      NotFoundError,
    );
  });

  it('CRUD de Pokémon no catálogo local (Create, List, GetById, Update, Delete)', async () => {
    const pokemonRepo = new InMemoryPokemonRepository();
    const createUC = new CreatePokemonUseCase(pokemonRepo);
    const listUC = new ListPokemonsUseCase(pokemonRepo);
    const getByIdUC = new GetPokemonByIdUseCase(pokemonRepo);
    const updateUC = new UpdatePokemonUseCase(pokemonRepo);
    const deleteUC = new DeletePokemonUseCase(pokemonRepo);

    const created = await createUC.execute({
      name: 'Charmander',
      type: 'Fire',
      level: 5,
      hp: 39,
      attack: 52,
      defense: 43,
    });

    expect((await listUC.execute({ type: 'Fire' })).length).toBe(1);
    expect((await listUC.execute({ page: 1, limit: 10 })).length).toBe(1);
    expect((await listUC.execute()).length).toBe(1);
    expect((await getByIdUC.execute(created.id)).name).toBe('Charmander');

    const updated = await updateUC.execute(created.id, {
      name: 'Charmeleon',
      hp: 58,
    });
    expect(updated.name).toBe('Charmeleon');
    expect(updated.hp).toBe(58);

    await deleteUC.execute(created.id);
    await expect(getByIdUC.execute(created.id)).rejects.toBeInstanceOf(
      AppError,
    );
    await expect(
      updateUC.execute('nao-existe', { name: 'X' }),
    ).rejects.toBeInstanceOf(AppError);
    await expect(deleteUC.execute('nao-existe')).rejects.toBeInstanceOf(
      AppError,
    );
  });
});
