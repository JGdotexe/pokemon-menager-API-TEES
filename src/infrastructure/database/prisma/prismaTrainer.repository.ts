import { Trainer, TrainerRole } from '@domain/entities/trainer';
import { ITrainerRepository } from '@domain/repositories/trainer.repository';
import { Trainer as PrismaTrainer } from '@prisma/client';
import { prisma } from './client';

export class PrismaTrainerRepository implements ITrainerRepository {
  private toDomain(raw: PrismaTrainer): Trainer {
    return new Trainer({
      id: raw.id,
      name: raw.name,
      email: raw.email,
      city: raw.city,
      password: raw.password,
      role: raw.role as TrainerRole,
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    });
  }

  async create(trainer: Trainer): Promise<void> {
    await prisma.trainer.create({
      data: {
        id: trainer.id,
        name: trainer.name,
        email: trainer.email,
        city: trainer.city,
        password: trainer.password,
        role: trainer.role,
      },
    });
  }

  async findById(id: string): Promise<Trainer | null> {
    const raw = await prisma.trainer.findUnique({
      where: { id },
    });

    if (!raw) return null;
    return this.toDomain(raw);
  }

  async findByEmail(email: string): Promise<Trainer | null> {
    const raw = await prisma.trainer.findUnique({
      where: { email },
    });

    if (!raw) return null;
    return this.toDomain(raw);
  }

  async updateRole(id: string, role: TrainerRole): Promise<Trainer> {
    const raw = await prisma.trainer.update({
      where: { id },
      data: { role },
    });

    return this.toDomain(raw);
  }
}
