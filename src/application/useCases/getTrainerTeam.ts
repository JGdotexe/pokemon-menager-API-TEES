import { Pokemon } from '@domain/entities/pokemon';
import { IPokemonRepository } from '@domain/repositories/pokemon.repository';
import { ITrainerRepository } from '@domain/repositories/trainer.repository';
import { NotFoundError } from '@domain/errors/notFound.error';

export class GetTrainerTeamUseCase {
  constructor(
    private pokemonRepository: IPokemonRepository,
    private trainerRepository: ITrainerRepository,
  ) {}

  async execute(trainerId: string): Promise<Pokemon[]> {
    const trainer = await this.trainerRepository.findById(trainerId);
    if (!trainer) {
      throw new NotFoundError('Treinador');
    }

    return this.pokemonRepository.findByTrainerId(trainerId);
  }
}
