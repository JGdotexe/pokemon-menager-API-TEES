import path from 'path';
import swaggerAutogen from 'swagger-autogen';

const doc = {
  info: {
    version: '2.0.0',
    title: 'PokéManager API',
    description:
      'API RESTful para gerenciamento de Treinadores e catálogo de Pokémons integrada à PokéAPI oficial, desenvolvida para a disciplina de Projeto de Banco de Dados / TEES (UFF)',
  },
  host: 'localhost:3333',
  basePath: '/',
  schemes: ['http'],
  consumes: ['application/json'],
  produces: ['application/json'],
  tags: [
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
      createdAt: '2026-09-10T12:00:00.000Z',
    },
    CreateTrainerDto: {
      name: 'Ash Ketchum',
      email: 'ash@kanto.org',
      city: 'Pallet Town',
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
const endpointsFiles = [path.resolve(__dirname, '../server.ts')];

swaggerAutogen({ openapi: '3.0.0' })(outputFile, endpointsFiles, doc);
