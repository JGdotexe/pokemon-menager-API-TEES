import rateLimit from 'express-rate-limit';
import { env } from '@infrastructure/config/env';

// Limitador global para rotas gerais da API
export const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  skip: () => env.NODE_ENV === 'test',
  message: {
    status: 'error',
    message:
      'Muitas requisições originadas deste IP. Tente novamente em 15 minutos.',
  },
});

// Limitador estrito para rotas de autenticação (anti-brute force)
export const authRateLimiter = rateLimit({
  windowMs: 5 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) =>
    env.NODE_ENV === 'test' && req.headers['x-test-rate-limit'] !== 'true',
  message: {
    status: 'error',
    message: 'Muitas tentativas de autenticação. Tente novamente em 5 minutos.',
  },
});
