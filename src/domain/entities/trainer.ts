import { AppError } from '@domain/errors/app.error';

export interface TrainerProps {
  id: string;
  name: string;
  email: string;
  city: string;
  createdAt?: Date;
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

    this.props = {
      ...props,
      name: props.name.trim(),
      email: props.email.trim().toLowerCase(),
      city: props.city.trim(),
      createdAt: props.createdAt ?? new Date(),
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

  get createdAt(): Date | undefined {
    return this.props.createdAt;
  }

  toJSON(): TrainerProps {
    return { ...this.props };
  }
}
