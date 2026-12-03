import crypto from 'crypto';
import { Pokemon } from '@domain/entities/pokemon';
import { IPokemonRepository } from '@domain/repositories/pokemon.repository';
import { ITrainerRepository } from '@domain/repositories/trainer.repository';
import { IPokeApiGateway } from '@application/gateways/pokeApi.gateway';
import { NotFoundError } from '@domain/errors/notFound.error';
import { ConflictError } from '@domain/errors/conflict.error';

export interface CapturePokemonInput {
  trainerId: string;
  name: string;
}

export class CapturePokemonUseCase {
  constructor(
    private pokemonRepository: IPokemonRepository,
    private trainerRepository: ITrainerRepository,
    private pokeApiGateway: IPokeApiGateway,
  ) {}

  async execute(input: CapturePokemonInput): Promise<Pokemon> {
    const trainer = await this.trainerRepository.findById(input.trainerId);
    if (!trainer) {
      throw new NotFoundError('Treinador');
    }

    const currentTeamCount = await this.pokemonRepository.countByTrainerId(
      input.trainerId,
    );

    if (currentTeamCount >= 6) {
      throw new ConflictError(
        'O treinador já possui o limite máximo de 6 Pokémons em seu time',
      );
    }

    const pokeApiData = await this.pokeApiGateway.searchPokemon(input.name);
    if (!pokeApiData) {
      throw new NotFoundError('Pokémon na PokéAPI');
    }

    const pokemon = new Pokemon({
      id: crypto.randomUUID(),
      name: pokeApiData.name,
      type: pokeApiData.types.join('/') || 'Normal',
      level: 1,
      hp: pokeApiData.hp,
      attack: pokeApiData.attack,
      defense: pokeApiData.defense,
      spriteUrl: pokeApiData.spriteUrl,
      trainerId: input.trainerId,
    });

    await this.pokemonRepository.create(pokemon);
    return pokemon;
  }
}
