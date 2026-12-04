# 🎮 PokéManager API

![CI Workflow](https://img.shields.io/github/actions/workflow/status/JGdotexe/pokemon-menager-API-TEES/ci.yml)
![License](https://img.shields.io/badge/license-ISC-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)

API RESTful para gerenciamento de Treinadores e Pokémons desenvolvida com Clean Architecture, Prisma ORM, Autenticação JWT, RBAC, Docker, Testes Automatizados e CI/CD.

🔗 **URL de Produção:** [https://pokemon-menager-api-tees.onrender.com](https://pokemon-menager-api-tees.onrender.com)
📖 **Documentação Swagger:** [https://pokemon-menager-api-tees.onrender.com/api/docs](https://pokemon-menager-api-tees.onrender.com/api/docs)

## 🛠️ Tecnologias Utilizadas

- **Node.js & TypeScript** (strict mode + path aliases)
- **Express 5** & **Clean Architecture** (Domain, Application, Infrastructure, Main)
- **Prisma ORM & PostgreSQL**
- **Zod** (validação de payloads e variáveis de ambiente)
- **JWT (`jsonwebtoken`) & `bcryptjs`** (Autenticação, Refresh Token e RBAC)
- **Helmet, CORS, Express Rate Limit & Sanitização** (Hardening OWASP)
- **Pino & Pino-HTTP** (Logs estruturados + Healthcheck `/health`)
- **Jest & Supertest & Nock** (Testes Unitários e de Integração/E2E)
- **Docker & Docker Compose** (Multi-stage build com usuário não-root)
- **GitHub Actions** (CI/CD)

## 📌 Principais Endpoints

- `GET /health` — Healthcheck da API e conexão com o PostgreSQL
- `GET /api/docs` — Documentação interativa Swagger / OpenAPI 3.0
- `POST /api/v1/auth/register` — Cadastro de treinador com senha criptografada
- `POST /api/v1/auth/login` — Login e emissão de JWT Access Token e Refresh Token
- `POST /api/v1/auth/refresh-token` — Renovação do Access Token
- `POST /api/v1/auth/logout` — Encerramento de sessão e revogação de token
- `GET /api/v1/me/team` — Lista o time do treinador autenticado
- `POST /api/v1/me/team/catch` — Captura Pokémon consultando a PokéAPI (máx. 6 por time)
- `DELETE /api/v1/me/team/:captureId` — Solta um Pokémon do próprio time
- `PATCH /api/v1/trainers/:id/role` — Altera o papel do treinador (RBAC: apenas `GYM_LEADER`)
- `GET /api/v1/pokedex/search?name=pikachu` — Consulta direta à PokéAPI
- `GET/POST/PUT/DELETE /api/v1/pokemons` — CRUD do catálogo local

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
- Node.js 20+
- Docker e Docker Compose instalados

```bash
# 1. Clone o repositório
git clone https://github.com/JGdotexe/pokemon-menager-API-TEES.git

# 2. Acesse a pasta
cd pokemon-menager-API-TEES

# 3. Configure as variáveis de ambiente
cp .env.example .env

# 4. Suba a aplicação e o banco via Docker
docker compose up -d --build

# 5. Execute os testes unitários
npm run test:unit

# 6. Execute os testes de integração (com banco de testes ativo)
npm run test:integration
```

## ☁️ Deploy em Produção (Render)

1. Crie um banco **PostgreSQL** no Render e copie a **Internal Database URL**.
2. Crie um **Web Service** conectado ao repositório escolhendo o runtime **Docker**.
3. Configure **Health Check Path** como `/health`.
4. Adicione as variáveis de ambiente: `NODE_ENV=production`, `PORT=3333`, `DATABASE_URL`, `JWT_SECRET` (mínimo 32 caracteres), `JWT_EXPIRES_IN=15m`, `POKEAPI_BASE_URL=https://pokeapi.co/api/v2` e `FRONTEND_URL`.
