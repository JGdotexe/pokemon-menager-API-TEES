import { InMemoryPokemonRepository } from '@infrastructure/database/inMemoryPokemon.repository';
import { CreatePokemonUseCase } from '@application/useCases/createPokemon';
import { ListPokemonsUseCase } from '@application/useCases/listPokemons';
import { GetPokemonByIdUseCase } from '@application/useCases/getPokemonById';
import { UpdatePokemonUseCase } from '@application/useCases/updatePokemon';
import { DeletePokemonUseCase } from '@application/useCases/deletePokemon';
import { PokemonController } from '@infrastructure/http/controllers/pokemon.controller';

// Repositório compartilhado (Singleton em memória durante o runtime)
const pokemonRepository = new InMemoryPokemonRepository();

export function makePokemonController(): PokemonController {
  const createPokemonUseCase = new CreatePokemonUseCase(pokemonRepository);
  const listPokemonsUseCase = new ListPokemonsUseCase(pokemonRepository);
  const getPokemonByIdUseCase = new GetPokemonByIdUseCase(pokemonRepository);
  const updatePokemonUseCase = new UpdatePokemonUseCase(pokemonRepository);
  const deletePokemonUseCase = new DeletePokemonUseCase(pokemonRepository);

  return new PokemonController(
    createPokemonUseCase,
    listPokemonsUseCase,
    getPokemonByIdUseCase,
    updatePokemonUseCase,
    deletePokemonUseCase,
  );
}
