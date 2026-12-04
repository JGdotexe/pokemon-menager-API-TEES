import { Request, Response } from 'express';
import { CreateTrainerUseCase } from '@application/useCases/createTrainer';
import { CapturePokemonUseCase } from '@application/useCases/capturePokemon';
import { GetTrainerTeamUseCase } from '@application/useCases/getTrainerTeam';
import { UpdateTrainerRoleUseCase } from '@application/useCases/updateTrainerRole';

export class TrainerController {
  constructor(
    private createTrainerUseCase: CreateTrainerUseCase,
    private capturePokemonUseCase: CapturePokemonUseCase,
    private getTrainerTeamUseCase: GetTrainerTeamUseCase,
    private updateTrainerRoleUseCase: UpdateTrainerRoleUseCase,
  ) {}

  async create(req: Request, res: Response): Promise<Response> {
    const { name, email, city, password } = req.body;

    const trainer = await this.createTrainerUseCase.execute({
      name,
      email,
      city,
      password,
    });

    return res.status(201).json({
      message: 'Treinador cadastrado com sucesso!',
      data: trainer.toJSON(),
    });
  }

  async capture(req: Request, res: Response): Promise<Response> {
    const trainerId = String(req.params.trainerId);
    const pokemonName = req.body.name;

    const capturedPokemon = await this.capturePokemonUseCase.execute({
      trainerId,
      name: pokemonName,
    });

    return res.status(201).json({
      message: 'Pokémon capturado com sucesso!',
      data: capturedPokemon.toJSON(),
    });
  }

  async getTeam(req: Request, res: Response): Promise<Response> {
    const trainerId = String(req.params.trainerId);

    const team = await this.getTrainerTeamUseCase.execute(trainerId);

    return res.status(200).json({
      data: team.map((pokemon) => pokemon.toJSON()),
    });
  }

  async updateRole(req: Request, res: Response): Promise<Response> {
    const trainerId = String(req.params.id);
    const { role } = req.body;

    const updatedTrainer = await this.updateTrainerRoleUseCase.execute({
      trainerId,
      role,
    });

    return res.status(200).json({
      message: 'Perfil do treinador atualizado com sucesso!',
      data: updatedTrainer.toJSON(),
    });
  }
}
