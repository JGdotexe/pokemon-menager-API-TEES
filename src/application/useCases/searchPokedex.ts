import {
  IPokeApiGateway,
  PokeApiPokemonDTO,
} from '@application/gateways/pokeApi.gateway';
import { NotFoundError } from '@domain/errors/notFound.error';

export interface SearchPokedexInput {
  name: string;
}

export class SearchPokedexUseCase {
  constructor(private pokeApiGateway: IPokeApiGateway) {}

  async execute(input: SearchPokedexInput): Promise<PokeApiPokemonDTO> {
    const pokemon = await this.pokeApiGateway.searchPokemon(input.name);

    if (!pokemon) {
      throw new NotFoundError('Pokémon na PokéAPI');
    }

    return pokemon;
  }
}
