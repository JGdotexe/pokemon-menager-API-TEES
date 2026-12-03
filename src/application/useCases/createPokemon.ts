import crypto from 'crypto';
import { Pokemon } from '@domain/entities/pokemon';
import { IPokemonRepository } from '@domain/repositories/pokemon.repository';
import { AppError } from '@domain/errors/app.error';
import { ConflictError } from '@domain/errors/conflict.error';

export interface CreatePokemonDTO {
  id?: string;
  name: string;
  type: string;
  level?: number;
  hp?: number;
  attack?: number;
  defense?: number;
  spriteUrl?: string | null;
  trainerId?: string | null;
}

export class CreatePokemonUseCase {
  constructor(private pokemonRepository: IPokemonRepository) {}

  async execute(data: CreatePokemonDTO): Promise<Pokemon> {
    const id = data.id && data.id.trim() !== '' ? data.id : crypto.randomUUID();

    const pokemonAlreadyExists = await this.pokemonRepository.findById(id);
    if (pokemonAlreadyExists) {
      throw new AppError('Pokémon com este ID já está cadastrado.', 400);
    }

    if (data.trainerId) {
      const currentCount = await this.pokemonRepository.countByTrainerId(
        data.trainerId,
      );
      if (currentCount >= 6) {
        throw new ConflictError(
          'O treinador já possui o limite máximo de 6 Pokémons em seu time',
        );
      }
    }

    const pokemon = new Pokemon({
      id,
      name: data.name,
      type: data.type,
      level: data.level ?? 1,
      hp: data.hp ?? 50,
      attack: data.attack ?? 50,
      defense: data.defense ?? 50,
      spriteUrl: data.spriteUrl ?? null,
      trainerId: data.trainerId ?? null,
    });

    await this.pokemonRepository.create(pokemon);
    return pokemon;
  }
}
