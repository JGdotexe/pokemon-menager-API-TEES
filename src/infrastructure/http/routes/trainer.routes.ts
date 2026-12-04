import { Router } from 'express';
import { makeTrainerController } from '@main/factories/makeTrainerController.factory';
import { validateRequest } from '../middlewares/validateRequest';
import { authenticatedHandler } from '../middlewares/authenticatedHandler';
import { roleHandler } from '../middlewares/roleHandler';
import {
  createTrainerSchema,
  trainerIdParamSchema,
  idParamSchema,
  updateTrainerRoleSchema,
  capturePokemonSchema,
} from '../schemas/trainer.schema';

const trainerRoutes = Router();
const trainerController = makeTrainerController();

trainerRoutes.post(
  '/',
  validateRequest({ body: createTrainerSchema }),
  (req, res, next) => {
    /*
      #swagger.tags = ['Trainers']
      #swagger.summary = 'Cadastra um novo Treinador'
      #swagger.description = 'Cadastra um novo treinador Pokémon no banco de dados com e-mail único.'
      #swagger.requestBody = {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/CreateTrainerDto' }
          }
        }
      }
      #swagger.responses[201] = {
        description: 'Treinador cadastrado com sucesso.',
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                message: { type: 'string', example: 'Treinador cadastrado com sucesso!' },
                data: { $ref: '#/components/schemas/Trainer' }
              }
            }
          }
        }
      }
      #swagger.responses[400] = {
        description: 'Dados de entrada inválidos.',
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/ErrorResponse' }
          }
        }
      }
      #swagger.responses[409] = {
        description: 'Conflito de e-mail duplicado.',
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/ErrorResponse' }
          }
        }
      }
    */
    return trainerController.create(req, res).catch(next);
  },
);

trainerRoutes.post(
  '/:trainerId/captures',
  validateRequest({
    params: trainerIdParamSchema,
    body: capturePokemonSchema,
  }),
  (req, res, next) => {
    /*
      #swagger.tags = ['Trainers']
      #swagger.summary = 'Captura um Pokémon para a equipe do treinador'
      #swagger.description = 'Consulta dados oficiais na PokéAPI (imagem, atributos base e tipos) e salva a captura no banco. Valida o limite de até 6 Pokémons no time ativo.'
      #swagger.parameters['trainerId'] = {
        in: 'path',
        type: 'string',
        required: true,
        description: 'UUID do Treinador'
      }
      #swagger.requestBody = {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/CapturePokemonDto' }
          }
        }
      }
      #swagger.responses[201] = {
        description: 'Pokémon capturado com sucesso!',
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                message: { type: 'string', example: 'Pokémon capturado com sucesso!' },
                data: { $ref: '#/components/schemas/Pokemon' }
              }
            }
          }
        }
      }
      #swagger.responses[400] = {
        description: 'Dados de entrada inválidos ou ID de treinador inválido.',
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/ErrorResponse' }
          }
        }
      }
      #swagger.responses[404] = {
        description: 'Treinador ou Pokémon na PokéAPI não encontrado.',
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/ErrorResponse' }
          }
        }
      }
      #swagger.responses[409] = {
        description: 'Treinador já possui o limite máximo de 6 Pokémons em seu time.',
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/ErrorResponse' }
          }
        }
      }
    */
    return trainerController.capture(req, res).catch(next);
  },
);

trainerRoutes.get(
  '/:trainerId/team',
  validateRequest({ params: trainerIdParamSchema }),
  (req, res, next) => {
    /*
      #swagger.tags = ['Trainers']
      #swagger.summary = 'Lista o time atual do treinador'
      #swagger.description = 'Retorna a lista de Pokémons associados à equipe do treinador informado.'
      #swagger.parameters['trainerId'] = {
        in: 'path',
        type: 'string',
        required: true,
        description: 'UUID do Treinador'
      }
      #swagger.responses[200] = {
        description: 'Time de Pokémons retornado com sucesso.',
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                data: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Pokemon' }
                }
              }
            }
          }
        }
      }
      #swagger.responses[404] = {
        description: 'Treinador não encontrado.',
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/ErrorResponse' }
          }
        }
      }
    */
    return trainerController.getTeam(req, res).catch(next);
  },
);

trainerRoutes.patch(
  '/:id/role',
  authenticatedHandler,
  roleHandler(['GYM_LEADER']),
  validateRequest({
    params: idParamSchema,
    body: updateTrainerRoleSchema,
  }),
  (req, res, next) => {
    /*
      #swagger.tags = ['Trainers']
      #swagger.summary = 'Altera o perfil de acesso (role) de um treinador'
      #swagger.description = 'Rota protegida por RBAC. Apenas treinadores com papel GYM_LEADER podem alterar papéis.'
      #swagger.security = [{ "bearerAuth": [] }]
      #swagger.parameters['id'] = {
        in: 'path',
        type: 'string',
        required: true,
        description: 'UUID do Treinador'
      }
      #swagger.requestBody = {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/UpdateRoleDto' }
          }
        }
      }
      #swagger.responses[200] = { description: 'Perfil atualizado com sucesso.' }
      #swagger.responses[401] = { description: 'Não autenticado.' }
      #swagger.responses[403] = { description: 'Acesso não autorizado (requer GYM_LEADER).' }
      #swagger.responses[404] = { description: 'Treinador não encontrado.' }
    */
    return trainerController.updateRole(req, res).catch(next);
  },
);

export { trainerRoutes };
