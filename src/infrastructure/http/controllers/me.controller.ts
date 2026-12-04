import { Request, Response } from 'express';
import { CapturePokemonUseCase } from '@application/useCases/capturePokemon';
import { ReleasePokemonUseCase } from '@application/useCases/releasePokemon';
import { GetTrainerTeamUseCase } from '@application/useCases/getTrainerTeam';

export class MeController {
  constructor(
    private capturePokemonUseCase: CapturePokemonUseCase,
    private releasePokemonUseCase: ReleasePokemonUseCase,
    private getTrainerTeamUseCase: GetTrainerTeamUseCase,
  ) {}

  async catchPokemon(req: Request, res: Response): Promise<Response> {
    const trainerId = req.user!.id;
    const { name } = req.body;

    const capturedPokemon = await this.capturePokemonUseCase.execute({
      trainerId,
      name,
    });

    return res.status(201).json({
      message: 'Pokémon capturado com sucesso!',
      data: capturedPokemon.toJSON(),
    });
  }

  async releasePokemon(req: Request, res: Response): Promise<Response> {
    const trainerId = req.user!.id;
    const captureId = String(req.params.captureId);

    await this.releasePokemonUseCase.execute({
      captureId,
      trainerId,
    });

    return res.status(200).json({
      message: 'Pokémon solto com sucesso!',
    });
  }

  async getTeam(req: Request, res: Response): Promise<Response> {
    const trainerId = req.user!.id;

    const team = await this.getTrainerTeamUseCase.execute(trainerId);

    return res.status(200).json({
      data: team.map((pokemon) => pokemon.toJSON()),
    });
  }
}
