import { z } from 'zod';

export const captureIdParamSchema = z.object({
  captureId: z.string().uuid('O ID da captura deve ser um UUID válido'),
});
