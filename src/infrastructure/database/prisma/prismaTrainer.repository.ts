import { Trainer } from '@domain/entities/trainer';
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
      createdAt: raw.createdAt,
    });
  }

  async create(trainer: Trainer): Promise<void> {
    await prisma.trainer.create({
      data: {
        id: trainer.id,
        name: trainer.name,
        email: trainer.email,
        city: trainer.city,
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
}
