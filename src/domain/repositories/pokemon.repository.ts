import { Pokemon } from '@domain/entities/pokemon';

export interface ListPokemonsOptions {
  type?: string;
  page?: number;
  limit?: number;
}

export interface IPokemonRepository {
  create(pokemon: Pokemon): Promise<void>;
  findById(id: string): Promise<Pokemon | null>;
  findAll(options?: ListPokemonsOptions): Promise<Pokemon[]>;
  findByType(type: string): Promise<Pokemon[]>;
  findByTrainerId(trainerId: string): Promise<Pokemon[]>;
  countByTrainerId(trainerId: string): Promise<number>;
  update(pokemon: Pokemon): Promise<void>;
  updateLevel(id: string, newLevel: number): Promise<void>;
  delete(id: string): Promise<void>;
}
