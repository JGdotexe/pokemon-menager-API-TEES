import { Router } from 'express';
import { makePokemonController } from '@main/factories/makePokemonController.factory';
import { validateRequest } from '../middlewares/validateRequest';
import {
  createPokemonSchema,
  updatePokemonSchema,
  listPokemonsQuerySchema,
  pokemonIdParamSchema,
} from '../schemas/pokemon.schema';

const pokemonRoutes = Router();
const pokemonController = makePokemonController();

pokemonRoutes.get(
  '/',
  validateRequest({ query: listPokemonsQuerySchema }),
  (req, res, next) => {
    /*
      #swagger.tags = ['Pokemons']
      #swagger.summary = 'Lista todos os Pokémons'
      #swagger.description = 'Retorna o catálogo de Pokémons cadastrados, permitindo filtragem opcional por tipo e paginação.'
      #swagger.parameters['type'] = {
        in: 'query',
        type: 'string',
        description: 'Filtro opcional por tipo do Pokémon (ex: Fire, Water, Electric, Grass)'
      }
      #swagger.parameters['page'] = {
        in: 'query',
        type: 'integer',
        description: 'Número da página (padrão: 1)'
      }
      #swagger.parameters['limit'] = {
        in: 'query',
        type: 'integer',
        description: 'Quantidade de registros por página (máximo: 50, padrão: 10)'
      }
      #swagger.responses[200] = {
        description: 'Catálogo de Pokémons retornado com sucesso.',
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                data: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Pokemon' }
                },
                meta: {
                  type: 'object',
                  properties: {
                    page: { type: 'integer', example: 1 },
                    limit: { type: 'integer', example: 10 },
                    total: { type: 'integer', example: 4 }
                  }
                }
              }
            }
          }
        }
      }
    */
    return pokemonController.list(req, res).catch(next);
  },
);

pokemonRoutes.get(
  '/:id',
  validateRequest({ params: pokemonIdParamSchema }),
  (req, res, next) => {
    /*
      #swagger.tags = ['Pokemons']
      #swagger.summary = 'Busca um Pokémon pelo ID'
      #swagger.description = 'Retorna os detalhes de um Pokémon específico a partir do seu identificador.'
      #swagger.parameters['id'] = {
        in: 'path',
        type: 'string',
        required: true,
        description: 'ID do Pokémon a ser buscado (ex: 25 ou UUID)'
      }
      #swagger.responses[200] = {
        description: 'Pokémon encontrado com sucesso.',
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                data: { $ref: '#/components/schemas/Pokemon' }
              }
            }
          }
        }
      }
      #swagger.responses[404] = {
        description: 'Pokémon não encontrado no catálogo.',
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/ErrorResponse' }
          }
        }
      }
    */
    return pokemonController.getById(req, res).catch(next);
  },
);

pokemonRoutes.post(
  '/',
  validateRequest({ body: createPokemonSchema }),
  (req, res, next) => {
    /*
      #swagger.tags = ['Pokemons']
      #swagger.summary = 'Cadastra um novo Pokémon'
      #swagger.description = 'Adiciona um novo Pokémon ao catálogo validando os campos obrigatórios via Zod.'
      #swagger.requestBody = {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/CreatePokemonDto' }
          }
        }
      }
      #swagger.responses[201] = {
        description: 'Pokémon cadastrado com sucesso.',
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                message: { type: 'string', example: 'Pokémon cadastrado com sucesso!' },
                data: { $ref: '#/components/schemas/Pokemon' }
              }
            }
          }
        }
      }
      #swagger.responses[400] = {
        description: 'Erro de validação de borda (Zod) ou ID duplicado.',
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/ErrorResponse' }
          }
        }
      }
      #swagger.responses[409] = {
        description: 'Conflito de negócio (ex: treinador já possui 6 Pokémons).',
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/ErrorResponse' }
          }
        }
      }
    */
    return pokemonController.create(req, res).catch(next);
  },
);

pokemonRoutes.put(
  '/:id',
  validateRequest({ params: pokemonIdParamSchema, body: updatePokemonSchema }),
  (req, res, next) => {
    /*
      #swagger.tags = ['Pokemons']
      #swagger.summary = 'Atualiza os dados de um Pokémon'
      #swagger.description = 'Atualiza as propriedades de um Pokémon existente no banco de dados.'
      #swagger.parameters['id'] = {
        in: 'path',
        type: 'string',
        required: true,
        description: 'ID do Pokémon a ser atualizado'
      }
      #swagger.requestBody = {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/UpdatePokemonDto' }
          }
        }
      }
      #swagger.responses[200] = {
        description: 'Pokémon atualizado com sucesso.',
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                message: { type: 'string', example: 'Pokémon atualizado com sucesso!' },
                data: { $ref: '#/components/schemas/Pokemon' }
              }
            }
          }
        }
      }
      #swagger.responses[404] = {
        description: 'Pokémon não encontrado.',
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/ErrorResponse' }
          }
        }
      }
    */
    return pokemonController.update(req, res).catch(next);
  },
);

pokemonRoutes.delete(
  '/:id',
  validateRequest({ params: pokemonIdParamSchema }),
  (req, res, next) => {
    /*
      #swagger.tags = ['Pokemons']
      #swagger.summary = 'Remove um Pokémon do catálogo'
      #swagger.description = 'Exclui um Pokémon do banco de dados com base no ID fornecido.'
      #swagger.parameters['id'] = {
        in: 'path',
        type: 'string',
        required: true,
        description: 'ID do Pokémon a ser removido'
      }
      #swagger.responses[204] = {
        description: 'Pokémon removido com sucesso (Sem conteúdo retornado).'
      }
      #swagger.responses[404] = {
        description: 'Pokémon não encontrado.',
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/ErrorResponse' }
          }
        }
      }
    */
    return pokemonController.delete(req, res).catch(next);
  },
);

export { pokemonRoutes };
