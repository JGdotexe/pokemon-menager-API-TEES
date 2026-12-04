import { Express } from 'express';
import fs from 'fs';
import path from 'path';
import swaggerUi from 'swagger-ui-express';
import { logger } from '@infrastructure/observability/logger';

export const setupSwagger = (app: Express): void => {
  const possiblePaths = [
    path.resolve(__dirname, 'swagger-output.json'),
    path.resolve(process.cwd(), 'src/main/config/swagger-output.json'),
    path.resolve(process.cwd(), 'dist/src/main/config/swagger-output.json'),
  ];

  const swaggerFile = possiblePaths.find((p) => fs.existsSync(p));

  if (swaggerFile) {
    const swaggerDocument = JSON.parse(fs.readFileSync(swaggerFile, 'utf8'));
    // Usa URL relativa para funcionar tanto localmente quanto em produção (Render)
    swaggerDocument.servers = [{ url: '/' }];
    app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
  } else {
    logger.warn(
      'Arquivo swagger-output.json não encontrado. Execute "npm run swagger".',
    );
  }
};
