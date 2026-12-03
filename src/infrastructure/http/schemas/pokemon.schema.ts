import { z } from 'zod';

export const createPokemonSchema = z.object({
  id: z.string().optional(),
  name: z
    .string({ required_error: 'O nome é obrigatório' })
    .min(2, 'O nome deve ter no mínimo 2 caracteres')
    .trim(),
  type: z.enum(
    [
      'FIRE',
      'WATER',
      'GRASS',
      'ELECTRIC',
      'POISON',
      'FLYING',
      'NORMAL',
      'BUG',
      'PSYCHIC',
      'GHOST',
      'DRAGON',
      'FAIRY',
      'FIGHTING',
      'GROUND',
      'ROCK',
      'STEEL',
      'ICE',
      'DARK',
    ],
    {
      errorMap: () => ({
        message:
          "Invalid enum value. Expected 'FIRE' | 'WATER' | 'GRASS' | 'ELECTRIC' | 'POISON' | 'FLYING'...",
      }),
    },
  ),
  level: z
    .number({ invalid_type_error: 'O nível deve ser um número' })
    .int('O nível deve ser um número inteiro')
    .min(1, 'O nível mínimo é 1')
    .max(100, 'Number must be less than or equal to 100')
    .optional()
    .default(1),
  hp: z
    .number({ invalid_type_error: 'O HP deve ser um número' })
    .int()
    .positive('O HP deve ser maior que zero')
    .optional()
    .default(50),
  attack: z
    .number({ invalid_type_error: 'O ataque deve ser um número' })
    .int()
    .positive('O ataque deve ser maior que zero')
    .optional()
    .default(50),
  defense: z
    .number({ invalid_type_error: 'A defesa deve ser um número' })
    .int()
    .positive('A defesa deve ser maior que zero')
    .optional()
    .default(50),
  trainerId: z.string().uuid('O trainerId deve ser um UUID válido').optional(),
});

export const updatePokemonSchema = z.object({
  name: z
    .string()
    .min(2, 'O nome deve ter no mínimo 2 caracteres')
    .trim()
    .optional(),
  type: z
    .enum([
      'FIRE',
      'WATER',
      'GRASS',
      'ELECTRIC',
      'POISON',
      'FLYING',
      'NORMAL',
      'BUG',
      'PSYCHIC',
    ])
    .optional(),
  level: z.number().int().min(1).max(100).optional(),
  hp: z.number().int().positive().optional(),
  attack: z.number().int().positive().optional(),
  defense: z.number().int().positive().optional(),
});

export const listPokemonsQuerySchema = z.object({
  type: z.string().optional(),
  page: z
    .string()
    .optional()
    .transform((val) => (val ? Number(val) : 1)),
  limit: z
    .string()
    .optional()
    .transform((val) => (val ? Number(val) : 10)),
  minLevel: z
    .string()
    .optional()
    .transform((val) => (val ? Number(val) : 1)),
  maxLevel: z
    .string()
    .optional()
    .transform((val) => (val ? Number(val) : 100)),
});

export const pokemonIdParamSchema = z.object({
  id: z.string().min(1, 'O ID do Pokémon é obrigatório'),
});

export type CreatePokemonDTO = z.infer<typeof createPokemonSchema>;
export type UpdatePokemonDTO = z.infer<typeof updatePokemonSchema>;
export type ListPokemonsQuery = z.infer<typeof listPokemonsQuerySchema>;
export type PokemonIdParam = z.infer<typeof pokemonIdParamSchema>;
