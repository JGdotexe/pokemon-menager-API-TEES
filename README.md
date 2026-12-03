# PokéManager API - Módulo 2 (Entrega 2)

![Node.js](https://img.shields.io/badge/Node.js-v20-green?logo=nodedotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-v5.0-blue?logo=typescript)
![Express](https://img.shields.io/badge/Express-v5.0-lightgrey?logo=express)
![Prisma](https://img.shields.io/badge/ORM-Prisma%206-indigo?logo=prisma)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL%2016-blue?logo=postgresql)
![Docker](https://img.shields.io/badge/Container-Docker-2496ED?logo=docker)
![Zod](https://img.shields.io/badge/Validation-Zod-3068b7)
![Clean Architecture](https://img.shields.io/badge/Architecture-Clean--Arch-orange)
![Swagger](https://img.shields.io/badge/Documentation-Swagger-brightgreen?logo=swagger)

API RESTful para gerenciamento de Treinadores e Pokémons com integração à **PokéAPI oficial**, persistência relacional com **PostgreSQL + Prisma ORM**, validação estrita com **Zod** e conteinerização completa com **Docker & Docker Compose**, desenvolvida na disciplina de **Projeto de Banco de Dados / Tópicos Especiais em Engenharia de Software (UFF)**.

Este repositório contempla a **Entrega 2 (Módulo 2)**.

---

## 🏛️ Arquitetura do Projeto (Clean Architecture)

O projeto segue rigorosamente os princípios da **Clean Architecture (Arquitetura Limpa)**, mantendo a regra de dependência voltada sempre para o núcleo de regras de negócio:

```text
src/
├── domain/                         # [Camada 1: Núcleo] Entidades e Contratos
│   ├── entities/                   # Regras de negócio puras (Pokemon, Trainer)
│   ├── errors/                     # Exceções de domínio (AppError, ConflictError, NotFoundError, UnauthorizedError)
│   └── repositories/               # Contratos de persistência (IPokemonRepository, ITrainerRepository)
│
├── application/                    # [Camada 2: Aplicação] Casos de Uso e Gateways
│   ├── gateways/                   # Contrato com APIs externas (IPokeApiGateway)
│   └── useCases/                   # Orquestração de regras de negócio:
│       ├── searchPokedex.ts        # Consulta na PokéAPI oficial
│       ├── createTrainer.ts        # Cadastro de treinador (com e-mail único)
│       ├── capturePokemon.ts       # Captura de Pokémon (regra do limite de 6 no time)
│       ├── getTrainerTeam.ts       # Listagem do time do treinador
│       ├── listTrainers.ts         # Listagem de treinadores
│       ├── getTrainerById.ts       # Busca de treinador por ID
│       ├── deleteTrainer.ts        # Remoção de treinador e liberação de Pokémons
│       ├── createPokemon.ts        # Criação de Pokémon no catálogo
│       ├── listPokemons.ts         # Listagem com filtros e paginação
│       ├── getPokemonById.ts       # Busca por ID
│       ├── updatePokemon.ts        # Atualização
│       └── deletePokemon.ts        # Exclusão
│
├── infrastructure/                 # [Camada 3: Infraestrutura e Frameworks]
│   ├── database/
│   │   ├── in-memory/              # Repositório em memória legado (InMemoryPokemonRepository)
│   │   └── prisma/                 # Persistência relacional PostgreSQL com Prisma ORM
│   │       ├── client.ts           # Instância singleton do PrismaClient
│   │       ├── prismaError.mapper.ts # Mapeamento de códigos Prisma (P2002, P2003, P2025) para AppError
│   │       ├── prismaPokemon.repository.ts # Implementação real de IPokemonRepository
│   │       └── prismaTrainer.repository.ts # Implementação real de ITrainerRepository
│   ├── providers/                  # Implementações de serviços externos
│   │   └── pokeApi.provider.ts     # Consumo da PokéAPI via Fetch API nativo
│   └── http/                       # Camada Web Express
│       ├── controllers/            # PokedexController, TrainerController, PokemonController
│       ├── middlewares/            # errorHandler global e validateRequest (Zod)
│       ├── routes/                 # pokedex.routes, trainer.routes, pokemon.routes
│       └── schemas/                # Schemas Zod de validação de borda
│
└── main/                           # [Camada 4: Composição / Setup]
    ├── config/                     # Swagger setup e swagger-autogen script
    ├── factories/                  # Injeção de dependências e composição das instâncias
    └── server.ts                   # Inicialização do servidor HTTP Express
```

---

## 🚀 Tecnologias Utilizadas

- **Runtime:** Node.js (v20+)
- **Linguagem:** TypeScript (strict mode ativado com path aliases `@domain/*`, `@application/*`, etc.)
- **Framework Web:** Express
- **Banco de Dados:** PostgreSQL 16
- **ORM:** Prisma ORM 6
- **Validação de Schemas:** Zod
- **Integração Externa:** PokéAPI oficial (Fetch API nativo)
- **Documentação Interativa:** Swagger UI Express + swagger-autogen (OpenAPI 3.0)
- **Conteinerização:** Docker & Docker Compose (com Postgres e pgAdmin 4)
- **Qualidade de Código:** ESLint + Prettier

---

## 🐳 Como Executar o Projeto com Docker Compose

### Pré-requisitos
- Docker e Docker Compose instalados.

### 1. Clonar o repositório e configurar variáveis de ambiente
```bash
# Clone o repositório
$ git clone https://github.com/JGdotexe/pokemon-menager-API-TEES.git
$ cd pokemon-menager-API-TEES

# Copie as variáveis de ambiente
$ cp .env.example .env
```

### 2. Subir os containers (API + PostgreSQL + pgAdmin)
```bash
$ docker compose up -d
```

### 3. Acessar os serviços
- **Swagger Documentation:** `http://localhost:3333/api/docs`
- **API Base:** `http://localhost:3333/api/v1`
- **pgAdmin 4:** `http://localhost:8080`
  - Usuário: `admin@pokemanager.com`
  - Senha: `adminpassword`

---

## 💻 Como Executar Localmente (Desenvolvimento)

```bash
# 1. Instalar as dependências
$ npm install

# 2. Gerar os artefatos do Prisma
$ npx prisma generate

# 3. Executar o servidor de desenvolvimento
$ npm run dev
```

---

## 📖 Endpoints da Entrega 2

A documentação interativa completa está em `http://localhost:3333/api/docs`.

### 1. Pokédex (Integração com PokéAPI)
- `GET /api/v1/pokedex/search?name=pikachu`: Consulta dados oficiais em tempo real na PokéAPI e retorna o DTO formatado com tipos, HP, ataque, defesa e sprite.

### 2. Treinadores (Trainers)
- `POST /api/v1/trainers`: Cadastra um novo Treinador no PostgreSQL com validação de unicidade de e-mail (retorna `409 Conflict` se duplicado via erro P2002).
- `GET /api/v1/trainers`: Lista todos os treinadores.
- `GET /api/v1/trainers/:id`: Busca treinador por ID (UUID).
- `DELETE /api/v1/trainers/:id`: Remove o treinador e torna seus Pokémons selvagens (`trainerId = null`).

### 3. Captura e Equipe Pokémon (Regra de Negócio: Limite de 6)
- `POST /api/v1/trainers/:trainerId/captures`:
  - Recebe o ID do treinador e o nome do Pokémon.
  - Consulta a PokéAPI oficial para validar a espécie e carregar atributos/imagem.
  - **Regra de Negócio:** Se o treinador já possui 6 Pokémons em seu time, impede a captura e responde com `409 Conflict` (`O treinador já possui o limite máximo de 6 Pokémons em seu time`).
  - Salva a captura no banco associada ao treinador.
- `GET /api/v1/trainers/:trainerId/team`: Lista o time atual de Pokémons do treinador.

### 4. Catálogo de Pokémons (Persistência Prisma + Paginação)
- `GET /api/v1/pokemons?type=Electric&page=1&limit=10`: Lista com suporte a filtros e paginação.
- `GET /api/v1/pokemons/:id`: Busca Pokémon por ID.
- `POST /api/v1/pokemons`: Cadastro manual no banco com validação Zod.
- `PUT /api/v1/pokemons/:id`: Atualização de Pokémon.
- `DELETE /api/v1/pokemons/:id`: Remoção de Pokémon.

---

## 🛡️ Tratamento Global de Erros e Validação de Borda

- **Validação com Zod (Fail-Fast):** Requisições com payloads incorretos são interrompidas na borda (`validateRequest`) respondendo imediatamente com `400 Bad Request` e a lista dos campos inválidos.
- **Mapeamento de Erros Prisma (`PrismaErrorMapper`):**
  - `P2002` (Violação de constraint única) $\rightarrow$ `409 Conflict`
  - `P2003` (Chave estrangeira inexistente) $\rightarrow$ `400 Bad Request`
  - `P2025` (Registro não encontrado) $\rightarrow$ `404 Not Found`
- **Exceções de Domínio:** `AppError`, `ConflictError`, `NotFoundError`, `UnauthorizedError`.
