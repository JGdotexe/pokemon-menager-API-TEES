import crypto from 'crypto';
import { Trainer } from '@domain/entities/trainer';
import { ITrainerRepository } from '@domain/repositories/trainer.repository';
import { ConflictError } from '@domain/errors/conflict.error';

export interface CreateTrainerDTO {
  name: string;
  email: string;
  city: string;
}

export class CreateTrainerUseCase {
  constructor(private trainerRepository: ITrainerRepository) {}

  async execute(data: CreateTrainerDTO): Promise<Trainer> {
    const emailNormalized = data.email.trim().toLowerCase();
    const existingTrainer =
      await this.trainerRepository.findByEmail(emailNormalized);

    if (existingTrainer) {
      throw new ConflictError(
        'Já existe um registro cadastrado com este email',
      );
    }

    const trainer = new Trainer({
      id: crypto.randomUUID(),
      name: data.name,
      email: emailNormalized,
      city: data.city,
    });

    await this.trainerRepository.create(trainer);
    return trainer;
  }
}
