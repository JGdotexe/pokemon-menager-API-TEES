import { Pokemon } from '@domain/entities/pokemon';
import {
  IPokemonRepository,
  ListPokemonsOptions,
} from '@domain/repositories/pokemon.repository';

export type ListPokemonsInput = ListPokemonsOptions;

export class ListPokemonsUseCase {
  constructor(private pokemonRepository: IPokemonRepository) {}

  async execute(input?: string | ListPokemonsInput): Promise<Pokemon[]> {
    if (typeof input === 'string') {
      return this.pokemonRepository.findByType(input);
    }
    if (input?.type && !input.page && !input.limit) {
      return this.pokemonRepository.findByType(input.type);
    }
    return this.pokemonRepository.findAll(input);
  }
}
