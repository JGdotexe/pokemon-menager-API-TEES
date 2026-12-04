import { Router } from 'express';
import { makeAuthController } from '@main/factories/makeAuthController.factory';
import { validateRequest } from '../middlewares/validateRequest';
import { authenticatedHandler } from '../middlewares/authenticatedHandler';
import { createTrainerSchema } from '../schemas/trainer.schema';
import { loginSchema, refreshTokenSchema } from '../schemas/auth.schema';

const authRoutes = Router();
const authController = makeAuthController();

authRoutes.post(
  '/register',
  validateRequest({ body: createTrainerSchema }),
  (req, res, next) => {
    /*
      #swagger.tags = ['Auth']
      #swagger.summary = 'Cadastro de treinador com senha criptografada'
      #swagger.requestBody = {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/CreateTrainerDto' }
          }
        }
      }
      #swagger.responses[201] = { description: 'Treinador cadastrado com sucesso.' }
      #swagger.responses[400] = { description: 'Dados de entrada inválidos.' }
      #swagger.responses[409] = { description: 'E-mail já cadastrado.' }
    */
    return authController.register(req, res).catch(next);
  },
);

authRoutes.post(
  '/login',
  validateRequest({ body: loginSchema }),
  (req, res, next) => {
    /*
      #swagger.tags = ['Auth']
      #swagger.summary = 'Autentica o treinador e retorna JWT Bearer Token e Refresh Token'
      #swagger.requestBody = {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/LoginDto' }
          }
        }
      }
      #swagger.responses[200] = { description: 'Login realizado com sucesso.' }
      #swagger.responses[401] = { description: 'Credenciais inválidas.' }
    */
    return authController.login(req, res).catch(next);
  },
);

authRoutes.post(
  '/refresh-token',
  validateRequest({ body: refreshTokenSchema }),
  (req, res, next) => {
    /*
      #swagger.tags = ['Auth']
      #swagger.summary = 'Renova o JWT Access Token usando o Refresh Token'
      #swagger.responses[200] = { description: 'Token renovado com sucesso.' }
      #swagger.responses[401] = { description: 'Refresh Token inválido ou expirado.' }
    */
    return authController.refreshToken(req, res).catch(next);
  },
);

authRoutes.post('/logout', authenticatedHandler, (req, res, next) => {
  /*
    #swagger.tags = ['Auth']
    #swagger.summary = 'Encerra a sessão atual e invalida o token JWT'
    #swagger.security = [{ "bearerAuth": [] }]
    #swagger.responses[200] = { description: 'Sessão encerrada com sucesso.' }
  */
  return authController.logout(req, res).catch(next);
});

export { authRoutes };
