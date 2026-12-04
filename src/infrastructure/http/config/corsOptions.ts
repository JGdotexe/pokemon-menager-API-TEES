import { CorsOptions } from 'cors';
import { env } from '@infrastructure/config/env';

const allowedOrigins = [env.FRONTEND_URL];

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    // Permite requisições sem origin (Swagger local, Postman, curl, testes) ou origens na whitelist
    if (
      !origin ||
      allowedOrigins.includes(origin) ||
      env.NODE_ENV !== 'production'
    ) {
      return callback(null, true);
    }
    return callback(new Error('Origem não permitida pela política de CORS.'));
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};
