import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import pinoHttp from 'pino-http';
import { setupSwagger } from '@main/config/swagger';
import { helmetOptions } from '@infrastructure/http/config/helmetOptions';
import { corsOptions } from '@infrastructure/http/config/corsOptions';
import {
  apiRateLimiter,
  authRateLimiter,
} from '@infrastructure/http/middlewares/rateLimiter';
import { sanitizeRequest } from '@infrastructure/http/middlewares/sanitizeRequest';
import { logger } from '@infrastructure/observability/logger';
import { healthRoutes } from '@infrastructure/http/routes/health.routes';
import { authRoutes } from '@infrastructure/http/routes/auth.routes';
import { meRoutes } from '@infrastructure/http/routes/me.routes';
import { pokemonRoutes } from '@infrastructure/http/routes/pokemon.routes';
import { trainerRoutes } from '@infrastructure/http/routes/trainer.routes';
import { pokedexRoutes } from '@infrastructure/http/routes/pokedex.routes';
import { errorHandler } from '@infrastructure/http/middlewares/errorHandler';

const app = express();

// 1. Headers defensivos e isolamento de origem
app.use(helmet(helmetOptions));
app.use(cors(corsOptions));

// 2. Logs HTTP estruturados (ignora /health para não poluir logs)
app.use(
  pinoHttp({
    logger,
    autoLogging: {
      ignore: (req) => req.url === '/health',
    },
  }),
);

// 3. Healthcheck profundo antes do Rate Limiter
app.use(healthRoutes);

// 4. Rate Limiting global + limite de carga e sanitização
app.use('/api', apiRateLimiter);
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));
app.use(sanitizeRequest);

// 5. Documentação Swagger (/api/docs)
setupSwagger(app);

// 6. Rate Limiting estrito nas rotas sensíveis de autenticação
app.use('/api/v1/auth/login', authRateLimiter);
app.use('/api/v1/auth/refresh-token', authRateLimiter);

// 7. Rotas da API
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/me', meRoutes);
app.use('/api/v1/pokemons', pokemonRoutes);
app.use('/api/v1/trainers', trainerRoutes);
app.use('/api/v1/pokedex', pokedexRoutes);

// 8. Middleware Global de Erros (OBRIGATORIAMENTE NO FINAL)
app.use(errorHandler);

export { app };
