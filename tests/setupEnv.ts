process.env.NODE_ENV = process.env.NODE_ENV || 'test';
process.env.PORT = process.env.PORT || '3334';
process.env.DATABASE_URL =
  process.env.DATABASE_URL ||
  'postgresql://pokemanager:password@localhost:5432/pokemanager_test?schema=public';
process.env.JWT_SECRET =
  process.env.JWT_SECRET ||
  'chave_exclusiva_para_ambiente_de_testes_unitarios_32_chars';
process.env.JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '15m';
process.env.POKEAPI_BASE_URL =
  process.env.POKEAPI_BASE_URL || 'https://pokeapi.co/api/v2';
process.env.FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';
