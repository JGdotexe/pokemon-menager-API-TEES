import { AppError } from '@domain/errors/app.error';

export interface PokemonProps {
  id: string;
  name: string;
  type: string;
  level?: number;
  hp: number;
  attack: number;
  defense: number;
  spriteUrl?: string | null;
  trainerId?: string | null;
}

export class Pokemon {
  private props: PokemonProps;

  constructor(props: PokemonProps) {
    if (!props.id || props.id.trim() === '') {
      throw new AppError('ID do Pokémon é obrigatório.', 400);
    }
    if (!props.name || props.name.trim() === '') {
      throw new AppError('Nome do Pokémon é obrigatório.', 400);
    }
    if (!props.type || props.type.trim() === '') {
      throw new AppError('Tipo do Pokémon é obrigatório.', 400);
    }
    if (props.hp <= 0) {
      throw new AppError('O HP do Pokémon deve ser maior que zero.', 400);
    }
    if (props.attack <= 0) {
      throw new AppError('O ataque do Pokémon deve ser maior que zero.', 400);
    }
    if (props.defense <= 0) {
      throw new AppError('A defesa do Pokémon deve ser maior que zero.', 400);
    }
    if (props.level !== undefined && (props.level < 1 || props.level > 100)) {
      throw new AppError('O nível do Pokémon deve estar entre 1 e 100.', 400);
    }

    this.props = {
      ...props,
      level: props.level ?? 1,
      spriteUrl: props.spriteUrl ?? null,
      trainerId: props.trainerId ?? null,
    };
  }

  get id(): string {
    return this.props.id;
  }

  get name(): string {
    return this.props.name;
  }

  get type(): string {
    return this.props.type;
  }

  get level(): number {
    return this.props.level ?? 1;
  }

  get hp(): number {
    return this.props.hp;
  }

  get attack(): number {
    return this.props.attack;
  }

  get defense(): number {
    return this.props.defense;
  }

  get spriteUrl(): string | null {
    return this.props.spriteUrl ?? null;
  }

  get trainerId(): string | null {
    return this.props.trainerId ?? null;
  }

  updateLevel(newLevel: number): void {
    if (newLevel < 1 || newLevel > 100) {
      throw new AppError('O nível do Pokémon deve estar entre 1 e 100.', 400);
    }
    this.props.level = newLevel;
  }

  assignToTrainer(trainerId: string | null): void {
    this.props.trainerId = trainerId;
  }

  update(props: Partial<Omit<PokemonProps, 'id'>>): void {
    if (props.name !== undefined) {
      if (props.name.trim() === '') {
        throw new AppError('Nome do Pokémon não pode ser vazio.', 400);
      }
      this.props.name = props.name;
    }
    if (props.type !== undefined) {
      if (props.type.trim() === '') {
        throw new AppError('Tipo do Pokémon não pode ser vazio.', 400);
      }
      this.props.type = props.type;
    }
    if (props.level !== undefined) {
      this.updateLevel(props.level);
    }
    if (props.hp !== undefined) {
      if (props.hp <= 0) {
        throw new AppError('O HP do Pokémon deve ser maior que zero.', 400);
      }
      this.props.hp = props.hp;
    }
    if (props.attack !== undefined) {
      if (props.attack <= 0) {
        throw new AppError('O ataque do Pokémon deve ser maior que zero.', 400);
      }
      this.props.attack = props.attack;
    }
    if (props.defense !== undefined) {
      if (props.defense <= 0) {
        throw new AppError('A defesa do Pokémon deve ser maior que zero.', 400);
      }
      this.props.defense = props.defense;
    }
    if (props.spriteUrl !== undefined) {
      this.props.spriteUrl = props.spriteUrl;
    }
    if (props.trainerId !== undefined) {
      this.props.trainerId = props.trainerId;
    }
  }

  toJSON(): PokemonProps {
    return { ...this.props };
  }
}
