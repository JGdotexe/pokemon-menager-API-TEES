import { Pokemon } from '@domain/entities/pokemon';
import {
  IPokemonRepository,
  ListPokemonsOptions,
} from '@domain/repositories/pokemon.repository';
import { Pokemon as PrismaPokemon } from '@prisma/client';
import { prisma } from './client';

export class PrismaPokemonRepository implements IPokemonRepository {
  private toDomain(raw: PrismaPokemon): Pokemon {
    return new Pokemon({
      id: raw.id,
      name: raw.name,
      type: raw.type,
      level: raw.level,
      hp: raw.hp,
      attack: raw.attack,
      defense: raw.defense,
      spriteUrl: raw.spriteUrl,
      trainerId: raw.trainerId,
    });
  }

  async create(pokemon: Pokemon): Promise<void> {
    await prisma.pokemon.create({
      data: {
        id: pokemon.id,
        name: pokemon.name,
        type: pokemon.type,
        level: pokemon.level,
        hp: pokemon.hp,
        attack: pokemon.attack,
        defense: pokemon.defense,
        spriteUrl: pokemon.spriteUrl,
        trainerId: pokemon.trainerId,
      },
    });
  }

  async findById(id: string): Promise<Pokemon | null> {
    const raw = await prisma.pokemon.findUnique({
      where: { id },
    });

    if (!raw) return null;
    return this.toDomain(raw);
  }

  async findAll(options?: ListPokemonsOptions): Promise<Pokemon[]> {
    const where: { type?: { equals: string; mode?: 'insensitive' } } = {};

    if (options?.type) {
      where.type = {
        equals: options.type,
        mode: 'insensitive',
      };
    }

    const page = options?.page && options.page > 0 ? options.page : 1;
    const limit =
      options?.limit && options.limit > 0 ? options.limit : undefined;
    const skip = limit ? (page - 1) * limit : undefined;
    const take = limit;

    const rawList = await prisma.pokemon.findMany({
      where,
      skip,
      take,
      orderBy: { createdAt: 'asc' },
    });

    return rawList.map((raw) => this.toDomain(raw));
  }

  async findByType(type: string): Promise<Pokemon[]> {
    const rawList = await prisma.pokemon.findMany({
      where: {
        type: {
          equals: type,
          mode: 'insensitive',
        },
      },
      orderBy: { createdAt: 'asc' },
    });

    return rawList.map((raw) => this.toDomain(raw));
  }

  async findByTrainerId(trainerId: string): Promise<Pokemon[]> {
    const rawList = await prisma.pokemon.findMany({
      where: { trainerId },
      orderBy: { createdAt: 'asc' },
    });

    return rawList.map((raw) => this.toDomain(raw));
  }

  async countByTrainerId(trainerId: string): Promise<number> {
    return prisma.pokemon.count({
      where: { trainerId },
    });
  }

  async update(pokemon: Pokemon): Promise<void> {
    await prisma.pokemon.update({
      where: { id: pokemon.id },
      data: {
        name: pokemon.name,
        type: pokemon.type,
        level: pokemon.level,
        hp: pokemon.hp,
        attack: pokemon.attack,
        defense: pokemon.defense,
        spriteUrl: pokemon.spriteUrl,
        trainerId: pokemon.trainerId,
      },
    });
  }

  async updateLevel(id: string, newLevel: number): Promise<void> {
    await prisma.pokemon.update({
      where: { id },
      data: { level: newLevel },
    });
  }

  async delete(id: string): Promise<void> {
    await prisma.pokemon.delete({
      where: { id },
    });
  }
}
