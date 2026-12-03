import { Router } from 'express';
import { makePokedexController } from '@main/factories/makePokedexController.factory';
import { validateRequest } from '../middlewares/validateRequest';
import { searchPokedexQuerySchema } from '../schemas/pokedex.schema';

const pokedexRoutes = Router();
const pokedexController = makePokedexController();

pokedexRoutes.get(
  '/search',
  validateRequest({ query: searchPokedexQuerySchema }),
  (req, res, next) => {
    /*
      #swagger.tags = ['Pokedex']
      #swagger.summary = 'Consulta um Pokémon diretamente na PokéAPI'
      #swagger.description = 'Busca informações oficiais de uma espécie Pokémon na PokéAPI externa e retorna o DTO formatado com tipos, atributos e sprite.'
      #swagger.parameters['name'] = {
        in: 'query',
        type: 'string',
        required: true,
        description: 'Nome da espécie do Pokémon (ex: pikachu, charizard, bulbasaur)'
      }
      #swagger.responses[200] = {
        description: 'Dados do Pokémon retornados com sucesso da PokéAPI.',
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                data: { $ref: '#/components/schemas/PokeApiPokemon' }
              }
            }
          }
        }
      }
      #swagger.responses[400] = {
        description: 'Parâmetro de busca inválido.',
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/ErrorResponse' }
          }
        }
      }
      #swagger.responses[404] = {
        description: 'Espécie Pokémon não encontrada na PokéAPI.',
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/ErrorResponse' }
          }
        }
      }
    */
    return pokedexController.search(req, res).catch(next);
  },
);

export { pokedexRoutes };
