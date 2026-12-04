import { Trainer, TrainerRole } from '@domain/entities/trainer';
import { ITrainerRepository } from '@domain/repositories/trainer.repository';

export class InMemoryTrainerRepository implements ITrainerRepository {
  public items: Trainer[] = [];

  async create(trainer: Trainer): Promise<void> {
    this.items.push(trainer);
  }

  async findById(id: string): Promise<Trainer | null> {
    return this.items.find((item) => item.id === id) || null;
  }

  async findByEmail(email: string): Promise<Trainer | null> {
    return this.items.find((item) => item.email === email) || null;
  }

  async updateRole(id: string, role: TrainerRole): Promise<Trainer> {
    const trainer = this.items.find((item) => item.id === id);
    if (!trainer) {
      throw new Error('Treinador não encontrado');
    }
    trainer.updateRole(role);
    return trainer;
  }
}
