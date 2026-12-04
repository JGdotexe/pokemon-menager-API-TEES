import { Pokemon } from '@domain/entities/pokemon';
import {
  IPokemonRepository,
  ListPokemonsOptions,
} from '@domain/repositories/pokemon.repository';

export class InMemoryPokemonRepository implements IPokemonRepository {
  public items: Pokemon[] = [];

  async create(pokemon: Pokemon): Promise<void> {
    this.items.push(pokemon);
  }

  async findById(id: string): Promise<Pokemon | null> {
    return this.items.find((item) => item.id === id) || null;
  }

  async findAll(options?: ListPokemonsOptions): Promise<Pokemon[]> {
    let result = [...this.items];
    if (options?.type) {
      result = result.filter(
        (item) => item.type.toLowerCase() === options.type?.toLowerCase(),
      );
    }
    if (options?.page && options?.limit) {
      const start = (options.page - 1) * options.limit;
      result = result.slice(start, start + options.limit);
    }
    return result;
  }

  async findByType(type: string): Promise<Pokemon[]> {
    return this.items.filter(
      (item) => item.type.toLowerCase() === type.toLowerCase(),
    );
  }

  async findByTrainerId(trainerId: string): Promise<Pokemon[]> {
    return this.items.filter((item) => item.trainerId === trainerId);
  }

  async countByTrainerId(trainerId: string): Promise<number> {
    return this.items.filter((item) => item.trainerId === trainerId).length;
  }

  async update(pokemon: Pokemon): Promise<void> {
    const index = this.items.findIndex((item) => item.id === pokemon.id);
    if (index !== -1) {
      this.items[index] = pokemon;
    }
  }

  async updateLevel(id: string, newLevel: number): Promise<void> {
    const pokemon = await this.findById(id);
    if (pokemon) {
      pokemon.updateLevel(newLevel);
    }
  }

  async delete(id: string): Promise<void> {
    const index = this.items.findIndex((item) => item.id === id);
    if (index !== -1) {
      this.items.splice(index, 1);
    }
  }
}
