# Checklist para o PokéManager API

## Entrega 1: Arquitetura Limpa, Repositório In-Memory e Contrato REST
- [x] Estrutura Clean Architecture: Pastas domain, application, infrastructure e main separadas.
- [x] Entidades & Repositórios: Entidade validando regras e contrato de repositório em memória funcional.
- [x] Rotas HTTP & REST: Verbos GET, POST, PUT e DELETE usando status codes adequados (200, 201, 204, 400, 404, 500).
- [x] Documentação: Swagger rodando sem erros na rota /api/docs.
- [x] Tratamento de Erros: Middleware errorHandler capturando exceções AppError.
- [x] GitHub: Repositório público com README.md contendo instruções de execução.

## Entrega 2: Persistência Relacional, Validação Zod e Integração PokéAPI
- [x] Persistência Relacional: Modelagem e migrations com PostgreSQL e Prisma ORM (Trainer e Pokemon).
- [x] PrismaPokemonRepository e PrismaTrainerRepository implementando as interfaces de domínio sem acoplamento.
- [x] Validação de Borda com Zod: Middlewares e Schemas para body, query e params (Fail-Fast).
- [x] Integração com PokéAPI oficial: Interface IPokeApiGateway e implementação PokeApiProvider.
- [x] Rota GET /api/v1/pokedex/search?name=... retornando DTO oficial com tipos, status e sprite.
- [x] Rota POST /api/v1/trainers com validação de duplicidade de e-mail (P2002 -> 409 Conflict).
- [x] Rota POST /api/v1/trainers/:trainerId/captures com regra de negócio (limite máximo de 6 Pokémons).
- [x] Rota GET /api/v1/trainers/:trainerId/team listando os Pokémons associados.
- [x] Tratamento Global de Erros: AppError, ConflictError, NotFoundError, ZodError e PrismaErrorMapper.
- [x] Conteinerização: Dockerfile multi-stage e docker-compose.yml (API + PostgreSQL + pgAdmin).
