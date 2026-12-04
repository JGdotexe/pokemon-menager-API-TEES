import { Trainer, TrainerRole } from '@domain/entities/trainer';
import { ITrainerRepository } from '@domain/repositories/trainer.repository';
import { NotFoundError } from '@domain/errors/notFound.error';

export interface UpdateTrainerRoleInput {
  trainerId: string;
  role: TrainerRole;
}

export class UpdateTrainerRoleUseCase {
  constructor(private trainerRepository: ITrainerRepository) {}

  async execute({ trainerId, role }: UpdateTrainerRoleInput): Promise<Trainer> {
    const trainer = await this.trainerRepository.findById(trainerId);

    if (!trainer) {
      throw new NotFoundError('Treinador');
    }

    return this.trainerRepository.updateRole(trainerId, role);
  }
}
