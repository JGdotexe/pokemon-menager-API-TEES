import { PrismaTrainerRepository } from '@infrastructure/database/prisma/prismaTrainer.repository';
import { PrismaPokemonRepository } from '@infrastructure/database/prisma/prismaPokemon.repository';
import { PokeApiProvider } from '@infrastructure/providers/pokeApi.provider';
import { CreateTrainerUseCase } from '@application/useCases/createTrainer';
import { CapturePokemonUseCase } from '@application/useCases/capturePokemon';
import { GetTrainerTeamUseCase } from '@application/useCases/getTrainerTeam';
import { TrainerController } from '@infrastructure/http/controllers/trainer.controller';

const trainerRepository = new PrismaTrainerRepository();
const pokemonRepository = new PrismaPokemonRepository();
const pokeApiProvider = new PokeApiProvider();

export function makeTrainerController(): TrainerController {
  const createTrainerUseCase = new CreateTrainerUseCase(trainerRepository);
  const capturePokemonUseCase = new CapturePokemonUseCase(
    pokemonRepository,
    trainerRepository,
    pokeApiProvider,
  );
  const getTrainerTeamUseCase = new GetTrainerTeamUseCase(
    pokemonRepository,
    trainerRepository,
  );

  return new TrainerController(
    createTrainerUseCase,
    capturePokemonUseCase,
    getTrainerTeamUseCase,
  );
}
