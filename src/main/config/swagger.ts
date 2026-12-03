import { Express } from 'express';
import fs from 'fs';
import path from 'path';
import swaggerUi from 'swagger-ui-express';

export const setupSwagger = (app: Express): void => {
  const possiblePaths = [
    path.resolve(__dirname, 'swagger-output.json'),
    path.resolve(process.cwd(), 'src/main/config/swagger-output.json'),
    path.resolve(process.cwd(), 'dist/src/main/config/swagger-output.json'),
  ];

  const swaggerFile = possiblePaths.find((p) => fs.existsSync(p));

  if (swaggerFile) {
    const swaggerDocument = JSON.parse(fs.readFileSync(swaggerFile, 'utf8'));
    app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
  } else {
    console.warn(
      '[WARN] Arquivo swagger-output.json não encontrado. Execute "npm run swagger".',
    );
  }
};
