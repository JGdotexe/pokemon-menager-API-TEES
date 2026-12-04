import { PrismaPokemonRepository } from '@infrastructure/database/prisma/prismaPokemon.repository';
import { PrismaTrainerRepository } from '@infrastructure/database/prisma/prismaTrainer.repository';
import { PokeApiProvider } from '@infrastructure/providers/pokeApi.provider';
import { CapturePokemonUseCase } from '@application/useCases/capturePokemon';
import { ReleasePokemonUseCase } from '@application/useCases/releasePokemon';
import { GetTrainerTeamUseCase } from '@application/useCases/getTrainerTeam';
import { MeController } from '@infrastructure/http/controllers/me.controller';

export function makeMeController(): MeController {
  const pokemonRepository = new PrismaPokemonRepository();
  const trainerRepository = new PrismaTrainerRepository();
  const pokeApiProvider = new PokeApiProvider();

  const capturePokemonUseCase = new CapturePokemonUseCase(
    pokemonRepository,
    trainerRepository,
    pokeApiProvider,
  );
  const releasePokemonUseCase = new ReleasePokemonUseCase(pokemonRepository);
  const getTrainerTeamUseCase = new GetTrainerTeamUseCase(
    pokemonRepository,
    trainerRepository,
  );

  return new MeController(
    capturePokemonUseCase,
    releasePokemonUseCase,
    getTrainerTeamUseCase,
  );
}
