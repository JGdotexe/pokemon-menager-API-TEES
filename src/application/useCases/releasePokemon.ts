import { IPokemonRepository } from '@domain/repositories/pokemon.repository';
import { NotFoundError } from '@domain/errors/notFound.error';
import { AppError } from '@domain/errors/app.error';

export interface ReleasePokemonInput {
  captureId: string;
  trainerId: string;
}

export class ReleasePokemonUseCase {
  constructor(private pokemonRepository: IPokemonRepository) {}

  async execute({ captureId, trainerId }: ReleasePokemonInput): Promise<void> {
    const pokemon = await this.pokemonRepository.findById(captureId);

    if (!pokemon) {
      throw new NotFoundError('Pokémon');
    }

    if (pokemon.trainerId !== trainerId) {
      throw new AppError(
        'Você só pode soltar Pokémons do seu próprio time.',
        403,
      );
    }

    await this.pokemonRepository.delete(captureId);
  }
}
