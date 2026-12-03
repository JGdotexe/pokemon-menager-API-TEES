import { PokeApiProvider } from '@infrastructure/providers/pokeApi.provider';
import { SearchPokedexUseCase } from '@application/useCases/searchPokedex';
import { PokedexController } from '@infrastructure/http/controllers/pokedex.controller';

const pokeApiProvider = new PokeApiProvider();

export function makePokedexController(): PokedexController {
  const searchPokedexUseCase = new SearchPokedexUseCase(pokeApiProvider);

  return new PokedexController(searchPokedexUseCase);
}
