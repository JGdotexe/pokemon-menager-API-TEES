import { PrismaTrainerRepository } from '@infrastructure/database/prisma/prismaTrainer.repository';
import { PrismaPokemonRepository } from '@infrastructure/database/prisma/prismaPokemon.repository';
import { PokeApiProvider } from '@infrastructure/providers/pokeApi.provider';
import { BcryptHashProvider } from '@infrastructure/providers/bcryptHash.provider';
import { CreateTrainerUseCase } from '@application/useCases/createTrainer';
import { CapturePokemonUseCase } from '@application/useCases/capturePokemon';
import { GetTrainerTeamUseCase } from '@application/useCases/getTrainerTeam';
import { UpdateTrainerRoleUseCase } from '@application/useCases/updateTrainerRole';
import { TrainerController } from '@infrastructure/http/controllers/trainer.controller';

const trainerRepository = new PrismaTrainerRepository();
const pokemonRepository = new PrismaPokemonRepository();
const pokeApiProvider = new PokeApiProvider();
const hashProvider = new BcryptHashProvider();

export function makeTrainerController(): TrainerController {
  const createTrainerUseCase = new CreateTrainerUseCase(
    trainerRepository,
    hashProvider,
  );
  const capturePokemonUseCase = new CapturePokemonUseCase(
    pokemonRepository,
    trainerRepository,
    pokeApiProvider,
  );
  const getTrainerTeamUseCase = new GetTrainerTeamUseCase(
    pokemonRepository,
    trainerRepository,
  );
  const updateTrainerRoleUseCase = new UpdateTrainerRoleUseCase(
    trainerRepository,
  );

  return new TrainerController(
    createTrainerUseCase,
    capturePokemonUseCase,
    getTrainerTeamUseCase,
    updateTrainerRoleUseCase,
  );
}
