import { Pokemon } from '@domain/entities/pokemon';
import { Trainer } from '@domain/entities/trainer';
import { AppError } from '@domain/errors/app.error';

describe('Entities (Unit)', () => {
  describe('Trainer', () => {
    it('deve criar treinador com role padrão TRAINER e omitir senha no toJSON', () => {
      const trainer = new Trainer({
        id: 't-1',
        name: '  Ash Ketchum  ',
        email: 'ASH@PALLET.COM',
        city: 'Pallet Town',
        password: 'hash',
      });

      expect(trainer.name).toBe('Ash Ketchum');
      expect(trainer.email).toBe('ash@pallet.com');
      expect(trainer.city).toBe('Pallet Town');
      expect(trainer.role).toBe('TRAINER');
      expect(trainer.createdAt).toBeInstanceOf(Date);
      expect(trainer.updatedAt).toBeInstanceOf(Date);
      expect(trainer.toJSON()).not.toHaveProperty('password');

      trainer.updateRole('GYM_LEADER');
      expect(trainer.role).toBe('GYM_LEADER');
    });

    it('deve validar campos obrigatórios do treinador lançando AppError', () => {
      expect(
        () =>
          new Trainer({
            id: '',
            name: 'Ash',
            email: 'a@b.com',
            city: 'Pallet',
            password: '123',
          }),
      ).toThrow(AppError);

      expect(
        () =>
          new Trainer({
            id: '1',
            name: 'As',
            email: 'a@b.com',
            city: 'Pallet',
            password: '123',
          }),
      ).toThrow(AppError);

      expect(
        () =>
          new Trainer({
            id: '1',
            name: 'Ash',
            email: 'invalido',
            city: 'Pallet',
            password: '123',
          }),
      ).toThrow(AppError);

      expect(
        () =>
          new Trainer({
            id: '1',
            name: 'Ash',
            email: 'a@b.com',
            city: 'P',
            password: '123',
          }),
      ).toThrow(AppError);

      expect(
        () =>
          new Trainer({
            id: '1',
            name: 'Ash',
            email: 'a@b.com',
            city: 'Pallet',
            password: '',
          }),
      ).toThrow(AppError);
    });
  });

  describe('Pokemon', () => {
    it('deve criar e atualizar Pokémon validando nível e atributos', () => {
      const pokemon = new Pokemon({
        id: 'p-1',
        name: 'Pikachu',
        type: 'Electric',
        hp: 35,
        attack: 55,
        defense: 40,
      });

      expect(pokemon.level).toBe(1);
      expect(pokemon.spriteUrl).toBeNull();
      expect(pokemon.trainerId).toBeNull();

      pokemon.assignToTrainer('t-1');
      expect(pokemon.trainerId).toBe('t-1');

      pokemon.update({
        name: 'Raichu',
        type: 'Electric',
        level: 25,
        hp: 60,
        attack: 90,
        defense: 55,
        spriteUrl: 'https://example.com/raichu.png',
        trainerId: 't-2',
      });

      expect(pokemon.name).toBe('Raichu');
      expect(pokemon.level).toBe(25);
      expect(pokemon.spriteUrl).toBe('https://example.com/raichu.png');
      expect(pokemon.trainerId).toBe('t-2');
      expect(pokemon.toJSON().name).toBe('Raichu');
    });

    it('deve lançar AppError para dados inválidos no construtor e update', () => {
      expect(
        () =>
          new Pokemon({
            id: '',
            name: 'Pikachu',
            type: 'Electric',
            hp: 35,
            attack: 55,
            defense: 40,
          }),
      ).toThrow(AppError);

      expect(
        () =>
          new Pokemon({
            id: '1',
            name: '',
            type: 'Electric',
            hp: 35,
            attack: 55,
            defense: 40,
          }),
      ).toThrow(AppError);

      expect(
        () =>
          new Pokemon({
            id: '1',
            name: 'Pikachu',
            type: '',
            hp: 35,
            attack: 55,
            defense: 40,
          }),
      ).toThrow(AppError);

      expect(
        () =>
          new Pokemon({
            id: '1',
            name: 'Pikachu',
            type: 'Electric',
            hp: 0,
            attack: 55,
            defense: 40,
          }),
      ).toThrow(AppError);

      expect(
        () =>
          new Pokemon({
            id: '1',
            name: 'Pikachu',
            type: 'Electric',
            hp: 35,
            attack: 0,
            defense: 40,
          }),
      ).toThrow(AppError);

      expect(
        () =>
          new Pokemon({
            id: '1',
            name: 'Pikachu',
            type: 'Electric',
            hp: 35,
            attack: 55,
            defense: 0,
          }),
      ).toThrow(AppError);

      expect(
        () =>
          new Pokemon({
            id: '1',
            name: 'Pikachu',
            type: 'Electric',
            level: 101,
            hp: 35,
            attack: 55,
            defense: 40,
          }),
      ).toThrow(AppError);

      const valid = new Pokemon({
        id: '1',
        name: 'Pikachu',
        type: 'Electric',
        hp: 35,
        attack: 55,
        defense: 40,
      });

      expect(() => valid.update({ name: '' })).toThrow(AppError);
      expect(() => valid.update({ type: '' })).toThrow(AppError);
      expect(() => valid.update({ level: 0 })).toThrow(AppError);
      expect(() => valid.update({ hp: 0 })).toThrow(AppError);
      expect(() => valid.update({ attack: 0 })).toThrow(AppError);
      expect(() => valid.update({ defense: 0 })).toThrow(AppError);
    });
  });
});
