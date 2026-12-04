import { z } from 'zod';

export const createTrainerSchema = z.object({
  name: z
    .string({ required_error: 'O nome é obrigatório' })
    .min(3, 'O nome deve ter no mínimo 3 caracteres')
    .trim(),
  email: z
    .string({ required_error: 'O e-mail é obrigatório' })
    .email('Formato de e-mail inválido')
    .toLowerCase()
    .trim(),
  city: z
    .string({ required_error: 'A cidade é obrigatória' })
    .min(2, 'A cidade deve ter no mínimo 2 caracteres')
    .trim(),
  password: z
    .string({ required_error: 'A senha é obrigatória' })
    .min(6, 'A senha deve ter no mínimo 6 caracteres'),
});

export const trainerIdParamSchema = z.object({
  trainerId: z.string().uuid('O ID do treinador deve ser um UUID válido'),
});

export const idParamSchema = z.object({
  id: z.string().uuid('O ID do treinador deve ser um UUID válido'),
});

export const updateTrainerRoleSchema = z.object({
  role: z.enum(['TRAINER', 'GYM_LEADER'], {
    required_error: 'O papel (role) é obrigatório',
    invalid_type_error: 'Papel inválido. Use TRAINER ou GYM_LEADER',
  }),
});

export const capturePokemonSchema = z.object({
  name: z
    .string({ required_error: 'O nome do Pokémon é obrigatório' })
    .min(1, 'O nome do Pokémon é obrigatório')
    .trim(),
});

export type CreateTrainerDTO = z.infer<typeof createTrainerSchema>;
export type TrainerIdParam = z.infer<typeof trainerIdParamSchema>;
export type CapturePokemonDTO = z.infer<typeof capturePokemonSchema>;
