import { Router } from 'express';
import { makeMeController } from '@main/factories/makeMeController.factory';
import { authenticatedHandler } from '../middlewares/authenticatedHandler';
import { validateRequest } from '../middlewares/validateRequest';
import { capturePokemonSchema } from '../schemas/trainer.schema';
import { captureIdParamSchema } from '../schemas/me.schema';

const meRoutes = Router();
const meController = makeMeController();

meRoutes.use(authenticatedHandler);

meRoutes.get('/team', (req, res, next) => {
  /*
    #swagger.tags = ['Me']
    #swagger.summary = 'Lista o time do treinador autenticado'
    #swagger.security = [{ "bearerAuth": [] }]
    #swagger.responses[200] = { description: 'Time retornado com sucesso.' }
    #swagger.responses[401] = { description: 'Não autenticado.' }
  */
  return meController.getTeam(req, res).catch(next);
});

meRoutes.post(
  '/team/catch',
  validateRequest({ body: capturePokemonSchema }),
  (req, res, next) => {
    /*
      #swagger.tags = ['Me']
      #swagger.summary = 'Captura um Pokémon para o time do treinador autenticado'
      #swagger.security = [{ "bearerAuth": [] }]
      #swagger.requestBody = {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/CapturePokemonDto' }
          }
        }
      }
      #swagger.responses[201] = { description: 'Pokémon capturado com sucesso!' }
      #swagger.responses[401] = { description: 'Não autenticado.' }
      #swagger.responses[409] = { description: 'Limite máximo de 6 Pokémons atingido.' }
    */
    return meController.catchPokemon(req, res).catch(next);
  },
);

meRoutes.delete(
  '/team/:captureId',
  validateRequest({ params: captureIdParamSchema }),
  (req, res, next) => {
    /*
      #swagger.tags = ['Me']
      #swagger.summary = 'Solta um Pokémon do time do treinador autenticado'
      #swagger.security = [{ "bearerAuth": [] }]
      #swagger.responses[200] = { description: 'Pokémon solto com sucesso!' }
      #swagger.responses[401] = { description: 'Não autenticado.' }
      #swagger.responses[403] = { description: 'Acesso negado: o Pokémon pertence a outro treinador.' }
      #swagger.responses[404] = { description: 'Pokémon não encontrado.' }
    */
    return meController.releasePokemon(req, res).catch(next);
  },
);

export { meRoutes };
