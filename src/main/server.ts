import { app } from './app';
import { env } from '@infrastructure/config/env';
import { prisma } from '@infrastructure/database/prisma/client';
import { logger } from '@infrastructure/observability/logger';

const server = app.listen(env.PORT, () => {
  logger.info(
    `PokéManager API rodando em modo [${env.NODE_ENV}] na porta ${env.PORT}`,
  );
  logger.info(`Swagger disponível em http://localhost:${env.PORT}/api/docs`);
});

async function gracefulShutdown(signal: string): Promise<void> {
  logger.warn(
    `Sinal ${signal} recebido. Encerrando servidor HTTP e conexões...`,
  );

  server.close(async () => {
    await prisma.$disconnect();
    logger.info('Conexões encerradas com segurança. Processo finalizado.');
    process.exit(0);
  });

  setTimeout(() => {
    logger.error('Tempo limite de encerramento excedido. Forçando saída.');
    process.exit(1);
  }, 10000);
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
