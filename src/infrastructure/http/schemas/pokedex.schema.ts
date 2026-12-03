import { z } from 'zod';

export const searchPokedexQuerySchema = z.object({
  name: z
    .string({ required_error: 'O parâmetro name é obrigatório' })
    .min(1, 'O nome deve conter pelo menos 1 caractere')
    .trim(),
});

export type SearchPokedexQuery = z.infer<typeof searchPokedexQuerySchema>;
