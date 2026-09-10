import { Router } from 'express';
import { makePokemonController } from '@main/factories/makePokemonController.factory';

const pokemonRoutes = Router();
const pokemonController = makePokemonController();

pokemonRoutes.get('/', (req, res, next) => {
  /*
    #swagger.tags = ['Pokemons']
    #swagger.summary = 'Lista todos os Pokémons'
    #swagger.description = 'Retorna o catálogo de Pokémons cadastrados, permitindo filtragem opcional por tipo.'
    #swagger.parameters['type'] = {
      in: 'query',
      type: 'string',
      description: 'Filtro opcional por tipo do Pokémon (ex: Fire, Water, Electric, Grass)'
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
              }
            }
          }
        }
      }
    }
  */
  return pokemonController.list(req, res).catch(next);
});

pokemonRoutes.get('/:id', (req, res, next) => {
  /*
    #swagger.tags = ['Pokemons']
    #swagger.summary = 'Busca um Pokémon pelo ID'
    #swagger.description = 'Retorna os detalhes de um Pokémon específico a partir do seu identificador.'
    #swagger.parameters['id'] = {
      in: 'path',
      type: 'string',
      required: true,
      description: 'ID do Pokémon a ser buscado (ex: 25)'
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
});

pokemonRoutes.post('/', (req, res, next) => {
  /*
    #swagger.tags = ['Pokemons']
    #swagger.summary = 'Cadastra um novo Pokémon'
    #swagger.description = 'Adiciona um novo Pokémon ao catálogo em memória validando os campos obrigatórios e regras de domínio.'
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
      description: 'Erro de validação ou ID duplicado.',
      content: {
        'application/json': {
          schema: { $ref: '#/components/schemas/ErrorResponse' }
        }
      }
    }
  */
  return pokemonController.create(req, res).catch(next);
});

pokemonRoutes.put('/:id', (req, res, next) => {
  /*
    #swagger.tags = ['Pokemons']
    #swagger.summary = 'Atualiza os dados de um Pokémon'
    #swagger.description = 'Atualiza as propriedades de um Pokémon existente no catálogo.'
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
});

pokemonRoutes.delete('/:id', (req, res, next) => {
  /*
    #swagger.tags = ['Pokemons']
    #swagger.summary = 'Remove um Pokémon do catálogo'
    #swagger.description = 'Exclui um Pokémon do catálogo com base no ID fornecido.'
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
});

export { pokemonRoutes };
