# PokeManager API - Modulo 1

![Node.js](https://img.shields.io/badge/Node.js-v20-green?logo=nodedotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-v5.0-blue?logo=typescript)
![Express](https://img.shields.io/badge/Express-v5.0-lightgrey?logo=express)
![Clean Architecture](https://img.shields.io/badge/Architecture-Clean--Arch-orange)
![Swagger](https://img.shields.io/badge/Documentation-Swagger-brightgreen?logo=swagger)

API RESTful para gerenciamento do catálogo e atributos de Pokémons desenvolvida na disciplina de **Tópicos Especiais em Engenharia de Software (UFF)**.

Este repositório contempla a **Entrega 1 (Módulo 1)**, focada no desacoplamento de código via **Clean Architecture**, persistência em memória (*In-Memory Repository*), documentação interativa gerada automaticamente com **Swagger / OpenAPI 3.0** e tratamento centralizado de exceções com **AppError** e **Middleware Global**.

---

## Arquitetura do Projeto

O projeto segue os princípios da **Clean Architecture (Arquitetura Limpa)**, mantendo a regra de dependência unidirecional voltada para o núcleo do domínio:

```text
src/
├── domain/                      # [Camada 1: Núcleo] Entidades e contratos
│   ├── entities/                # Regras de negócio puras (Pokemon com validações)
│   ├── errors/                  # Exceções customizadas de domínio (AppError)
│   └── repositories/            # Contratos de persistência (IPokemonRepository)
│
├── application/                 # [Camada 2: Aplicação] Casos de Uso e Orquestração
│   └── useCases/                # CreatePokemon, ListPokemons, GetPokemonById, UpdatePokemon, DeletePokemon
│
├── infrastructure/              # [Camada 3: Infraestrutura e Frameworks]
│   ├── database/                # Implementação em memória (InMemoryPokemonRepository)
│   └── http/                    # Express: Controllers, Middlewares e Rotas
│       ├── controllers/         # PokemonController (limpo, sem try/catch)
│       ├── middlewares/         # Middleware global de captura de erros (errorHandler)
│       └── routes/              # Roteamento Express com anotações Swagger (#swagger.*)
│
└── main/                        # [Camada 4: Composição / Setup]
    ├── config/                  # Swagger setup e swagger-autogen script
    ├── factories/               # Injeção de dependências (makePokemonController)
    └── server.ts                # Inicialização do servidor HTTP e pipeline Express
```

---

## Tecnologias Utilizadas

- **Runtime:** Node.js
- **Linguagem:** TypeScript (strict mode ativado)
- **Framework Web:** Express
- **Execução em Desenvolvimento:** tsx
- **Documentação da API:** Swagger UI Express + swagger-autogen (OpenAPI 3.0)
- **Padronização e Qualidade:** ESLint + Prettier

---

## Como Executar o Projeto Localmente

### Pré-requisitos

- Node.js (v18 ou superior)
- npm ou pnpm instalado

### Passo a Passo

```bash
# 1. Clonar o repositório
$ git clone https://github.com/JGdotexe/pokemon-menager-API-TEES.git

# 2. Acessar a pasta do projeto
$ cd pokemon-menager-API-TEES

# 3. Instalar as dependências
$ npm install

# 4. Executar o projeto em modo de desenvolvimento (gera o Swagger e inicia o servidor)
$ npm run dev
```

O servidor iniciará na porta **3333**:
- **API Base URL:** `http://localhost:3333/api/v1`
- **Documentação Interativa (Swagger UI):** `http://localhost:3333/api/docs`

---

## Documentação dos Endpoints (RESTful)

A documentação completa e interativa com a opção **"Try it out"** está disponível em `http://localhost:3333/api/docs`.

| Método | Endpoint | Descrição | Status de Sucesso |
|---|---|---|---|
| **POST** | `/api/v1/pokemons` | Cadastra um novo Pokémon no catálogo | `201 Created` |
| **GET** | `/api/v1/pokemons` | Lista todos os Pokémons (com suporte a `?type=Fire`) | `200 OK` |
| **GET** | `/api/v1/pokemons/:id` | Busca os dados de um Pokémon pelo seu ID | `200 OK` |
| **PUT** | `/api/v1/pokemons/:id` | Atualiza os atributos de um Pokémon | `200 OK` |
| **DELETE**| `/api/v1/pokemons/:id` | Remove um Pokémon do catálogo | `204 No Content` |

---

## Exemplos de Requisições (cURL)

### 1. Cadastrar Pokémon (POST - Status 201 Created)
```bash
curl --request POST \
  --url http://localhost:3333/api/v1/pokemons \
  --header 'Content-Type: application/json' \
  --data '{
    "id": "150",
    "name": "Mewtwo",
    "type": "Psychic",
    "hp": 106,
    "attack": 110,
    "defense": 90
  }'
```

### 2. Listar Todos os Pokémons (GET - Status 200 OK)
```bash
curl --request GET \
  --url http://localhost:3333/api/v1/pokemons
```

### 3. Filtrar por Tipo (GET com Query Param - Status 200 OK)
```bash
curl --request GET \
  --url 'http://localhost:3333/api/v1/pokemons?type=Electric'
```

### 4. Buscar por ID (GET com Route Param - Status 200 OK)
```bash
curl --request GET \
  --url http://localhost:3333/api/v1/pokemons/25
```

### 5. Atualizar Pokémon (PUT - Status 200 OK)
```bash
curl --request PUT \
  --url http://localhost:3333/api/v1/pokemons/25 \
  --header 'Content-Type: application/json' \
  --data '{
    "name": "Pikachu Fortalecido",
    "type": "Electric",
    "hp": 50,
    "attack": 65,
    "defense": 45
  }'
```

### 6. Remover Pokémon (DELETE - Status 204 No Content)
```bash
curl --request DELETE \
  --url http://localhost:3333/api/v1/pokemons/25
```

---

## Padronização e Tratamento de Erros

A API adota a classe customizada `AppError` e um **Middleware Global de Erros (`errorHandler`)**:
- Erros de validação e regra de negócio retornam respostas JSON padronizadas com status `400 Bad Request`, `404 Not Found` ou `409 Conflict`.
- Exceções não tratadas disparam status `500 Internal Server Error` sem expor a stack interna da aplicação para o cliente.

Exemplo de resposta de erro:
```json
{
  "status": "error",
  "statusCode": 404,
  "message": "Pokémon não encontrado no catálogo."
}
```

---

## Checklist de Requisitos da Entrega 1

- [x] **Estrutura Clean Architecture:** Pastas `domain`, `application`, `infrastructure` e `main` separadas.
- [x] **Entidades & Repositórios:** Entidade `Pokemon` com validações de negócio e `InMemoryPokemonRepository` funcional.
- [x] **Rotas HTTP & REST:** Operações GET, POST, PUT e DELETE implementadas com status codes semânticos (`200`, `201`, `204`, `400`, `404`, `500`).
- [x] **Documentação:** Swagger UI rodando interativamente em `/api/docs`.
- [x] **Tratamento de Erros:** Middleware central `errorHandler` capturando instâncias de `AppError`.
- [x] **Documentação do Repositório:** `README.md` completo com guia de execução e exemplos cURL.
