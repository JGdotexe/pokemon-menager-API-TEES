import { Pokemon } from '@domain/entities/pokemon';
import {
  IPokemonRepository,
  ListPokemonsOptions,
} from '@domain/repositories/pokemon.repository';

export class InMemoryPokemonRepository implements IPokemonRepository {
  public items: Pokemon[] = [
    new Pokemon({
      id: '1',
      name: 'Bulbasaur',
      type: 'Grass',
      hp: 45,
      attack: 49,
      defense: 49,
    }),
    new Pokemon({
      id: '4',
      name: 'Charmander',
      type: 'Fire',
      hp: 39,
      attack: 52,
      defense: 43,
    }),
    new Pokemon({
      id: '7',
      name: 'Squirtle',
      type: 'Water',
      hp: 44,
      attack: 48,
      defense: 65,
    }),
    new Pokemon({
      id: '25',
      name: 'Pikachu',
      type: 'Electric',
      hp: 35,
      attack: 55,
      defense: 40,
    }),
  ];

  async create(pokemon: Pokemon): Promise<void> {
    this.items.push(pokemon);
  }

  async findById(id: string): Promise<Pokemon | null> {
    const pokemon = this.items.find((item) => item.id === id);
    if (!pokemon) return null;
    return pokemon;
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
