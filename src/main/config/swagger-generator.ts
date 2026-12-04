import path from 'path';
import swaggerAutogen from 'swagger-autogen';

const doc = {
  info: {
    version: '3.0.0',
    title: 'PokéManager API',
    description:
      'API RESTful para gerenciamento de Treinadores e catálogo de Pokémons integrada à PokéAPI oficial, com autenticação JWT, RBAC, Docker, Testes e CI/CD.',
  },
  host: 'localhost:3333',
  basePath: '/',
  schemes: ['http', 'https'],
  consumes: ['application/json'],
  produces: ['application/json'],
  securityDefinitions: {
    bearerAuth: {
      type: 'apiKey',
      name: 'Authorization',
      in: 'header',
      description: 'Informe o Token JWT no formato: Bearer <seu_token>',
    },
  },
  tags: [
    {
      name: 'Auth',
      description: 'Endpoints de registro, login, refresh token e logout',
    },
    {
      name: 'Me',
      description: 'Endpoints protegidos do time do treinador autenticado',
    },
    {
      name: 'Pokemons',
      description: 'Endpoints de gerenciamento do catálogo de Pokémons',
    },
    {
      name: 'Trainers',
      description: 'Endpoints de gerenciamento de Treinadores e suas equipes',
    },
    {
      name: 'Pokedex',
      description: 'Endpoints de consulta direta à PokéAPI oficial',
    },
  ],
  definitions: {
    Pokemon: {
      id: '25',
      name: 'Pikachu',
      type: 'Electric',
      level: 1,
      hp: 35,
      attack: 55,
      defense: 40,
      spriteUrl:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
      trainerId: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    },
    CreatePokemonDto: {
      name: 'Pikachu',
      type: 'ELECTRIC',
      level: 5,
      hp: 35,
      attack: 55,
      defense: 40,
      trainerId: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    },
    UpdatePokemonDto: {
      name: 'Raichu',
      type: 'ELECTRIC',
      level: 25,
      hp: 60,
      attack: 90,
      defense: 55,
    },
    Trainer: {
      id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
      name: 'Ash Ketchum',
      email: 'ash@kanto.org',
      city: 'Pallet Town',
      role: 'TRAINER',
      createdAt: '2026-09-10T12:00:00.000Z',
    },
    CreateTrainerDto: {
      name: 'Ash Ketchum',
      email: 'ash@kanto.org',
      city: 'Pallet Town',
      password: 'pikachuPassword123',
    },
    LoginDto: {
      email: 'ash@kanto.org',
      password: 'pikachuPassword123',
    },
    UpdateRoleDto: {
      role: 'GYM_LEADER',
    },
    CapturePokemonDto: {
      name: 'pikachu',
    },
    PokeApiPokemon: {
      id: 25,
      name: 'Pikachu',
      types: ['Electric'],
      hp: 35,
      attack: 55,
      defense: 40,
      spriteUrl:
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
    },
    ErrorResponse: {
      status: 'error',
      statusCode: 400,
      message: 'Mensagem explicativa do erro.',
      details: [
        {
          field: 'campo',
          message: 'Descrição do erro de validação',
        },
      ],
    },
  },
};

const outputFile = path.resolve(__dirname, 'swagger-output.json');
const endpointsFiles = [path.resolve(__dirname, '../app.ts')];

swaggerAutogen({ openapi: '3.0.0' })(outputFile, endpointsFiles, doc);
