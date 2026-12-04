import {
  IPokeApiGateway,
  PokeApiPokemonDTO,
} from '@application/gateways/pokeApi.gateway';

export class FakePokeApiGateway implements IPokeApiGateway {
  async searchPokemon(name: string): Promise<PokeApiPokemonDTO | null> {
    const normalized = name.trim().toLowerCase();

    if (normalized === 'missingno' || normalized === 'inexistente') {
      return null;
    }

    return {
      id: 25,
      name: normalized.toUpperCase(),
      types: ['ELECTRIC'],
      hp: 35,
      attack: 55,
      defense: 40,
      spriteUrl:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
    };
  }
}
