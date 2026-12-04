import { AppError } from '@domain/errors/app.error';

export type TrainerRole = 'TRAINER' | 'GYM_LEADER';

export interface TrainerProps {
  id: string;
  name: string;
  email: string;
  city: string;
  password: string;
  role?: TrainerRole;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface PublicTrainerDTO {
  id: string;
  name: string;
  email: string;
  city: string;
  role: TrainerRole;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Trainer {
  private props: TrainerProps;

  constructor(props: TrainerProps) {
    if (!props.id || props.id.trim() === '') {
      throw new AppError('ID do Treinador é obrigatório.', 400);
    }
    if (!props.name || props.name.trim().length < 3) {
      throw new AppError(
        'Nome do Treinador deve ter no mínimo 3 caracteres.',
        400,
      );
    }
    if (!props.email || !props.email.includes('@')) {
      throw new AppError('E-mail do Treinador deve ser válido.', 400);
    }
    if (!props.city || props.city.trim().length < 2) {
      throw new AppError(
        'Cidade do Treinador deve ter no mínimo 2 caracteres.',
        400,
      );
    }
    if (!props.password || props.password.trim() === '') {
      throw new AppError('Senha do Treinador é obrigatória.', 400);
    }

    this.props = {
      ...props,
      name: props.name.trim(),
      email: props.email.trim().toLowerCase(),
      city: props.city.trim(),
      role: props.role ?? 'TRAINER',
      createdAt: props.createdAt ?? new Date(),
      updatedAt: props.updatedAt ?? new Date(),
    };
  }

  get id(): string {
    return this.props.id;
  }

  get name(): string {
    return this.props.name;
  }

  get email(): string {
    return this.props.email;
  }

  get city(): string {
    return this.props.city;
  }

  get password(): string {
    return this.props.password;
  }

  get role(): TrainerRole {
    return this.props.role ?? 'TRAINER';
  }

  get createdAt(): Date | undefined {
    return this.props.createdAt;
  }

  get updatedAt(): Date | undefined {
    return this.props.updatedAt;
  }

  updateRole(role: TrainerRole): void {
    this.props.role = role;
    this.props.updatedAt = new Date();
  }

  // Garante que o hash da senha nunca vaze ao serializar o treinador
  toJSON(): PublicTrainerDTO {
    return {
      id: this.props.id,
      name: this.props.name,
      email: this.props.email,
      city: this.props.city,
      role: this.role,
      createdAt: this.props.createdAt,
      updatedAt: this.props.updatedAt,
    };
  }
}
