export interface PokeApiPokemonDTO {
  id: number;
  name: string;
  types: string[];
  hp: number;
  attack: number;
  defense: number;
  spriteUrl: string | null;
}

export interface IPokeApiGateway {
  searchPokemon(nameOrId: string): Promise<PokeApiPokemonDTO | null>;
}
