import request from 'supertest';
import { app } from '@main/app';
import { prisma } from '@infrastructure/database/prisma/client';
import { resetDatabase } from '../helpers/resetDb';

function mockPokeApiFetch(name: string, id = 25) {
  jest.spyOn(global, 'fetch').mockResolvedValueOnce({
    ok: true,
    status: 200,
    json: async () => ({
      id,
      name: name.toLowerCase(),
      types: [{ type: { name: 'electric' } }],
      stats: [
        { stat: { name: 'hp' }, base_stat: 35 },
        { stat: { name: 'attack' }, base_stat: 55 },
        { stat: { name: 'defense' }, base_stat: 40 },
      ],
      sprites: {
        other: {
          'official-artwork': {
            front_default: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
          },
        },
      },
    }),
  } as Response);
}

describe('Fluxo Principal: Register, Login, Catch, List e Release (Integration)', () => {
  beforeEach(async () => {
    await resetDatabase();
    jest.restoreAllMocks();
  });

  afterAll(async () => {
    jest.restoreAllMocks();
    await resetDatabase();
    await prisma.$disconnect();
  });

  it('deve registrar, autenticar, capturar, listar e soltar Pokémon com sucesso', async () => {
    // 1. Register
    const registerRes = await request(app).post('/api/v1/auth/register').send({
      name: 'Ash Ketchum',
      email: 'ash@kanto.com',
      city: 'Pallet Town',
      password: 'pikachuPassword123',
    });

    expect(registerRes.status).toBe(201);
    expect(registerRes.body.data).toHaveProperty('id');
    expect(registerRes.body.data).not.toHaveProperty('password');

    // 2. Login
    const loginRes = await request(app).post('/api/v1/auth/login').send({
      email: 'ash@kanto.com',
      password: 'pikachuPassword123',
    });

    expect(loginRes.status).toBe(200);
    const { token, refreshToken } = loginRes.body;
    expect(token).toBeDefined();
    expect(refreshToken).toBeDefined();

    // 3. Catch (interceptando chamada externa à PokéAPI)
    mockPokeApiFetch('pikachu', 25);
    const catchRes = await request(app)
      .post('/api/v1/me/team/catch')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'pikachu' });

    expect(catchRes.status).toBe(201);
    expect(catchRes.body.data.name).toBe('PIKACHU');
    const captureId = catchRes.body.data.id;

    // 4. List (time do treinador autenticado e catálogo geral)
    const teamRes = await request(app)
      .get('/api/v1/me/team')
      .set('Authorization', `Bearer ${token}`);

    expect(teamRes.status).toBe(200);
    expect(teamRes.body.data).toHaveLength(1);

    const listRes = await request(app).get('/api/v1/pokemons');
    expect(listRes.status).toBe(200);
    expect(listRes.body.data).toHaveLength(1);

    // 5. Release (soltar Pokémon)
    const releaseRes = await request(app)
      .delete(`/api/v1/me/team/${captureId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(releaseRes.status).toBe(200);

    // 6. Refresh Token (rotação)
    const refreshRes = await request(app)
      .post('/api/v1/auth/refresh-token')
      .send({ refreshToken });

    expect(refreshRes.status).toBe(200);
    expect(refreshRes.body.token).toBeDefined();
    expect(refreshRes.body.refreshToken).not.toBe(refreshToken);

    // Reuso do refresh token antigo deve falhar
    const reuseRes = await request(app)
      .post('/api/v1/auth/refresh-token')
      .send({ refreshToken });
    expect(reuseRes.status).toBe(401);

    // 7. Logout e Blacklist
    const logoutRes = await request(app)
      .post('/api/v1/auth/logout')
      .set('Authorization', `Bearer ${token}`);
    expect(logoutRes.status).toBe(200);

    const blockedRes = await request(app)
      .get('/api/v1/me/team')
      .set('Authorization', `Bearer ${token}`);
    expect(blockedRes.status).toBe(401);
  });

  it('deve bloquear a captura do 7º Pokémon com 409 Conflict', async () => {
    await request(app).post('/api/v1/auth/register').send({
      name: 'Red',
      email: 'red@kanto.com',
      city: 'Pallet Town',
      password: 'charizardPassword123',
    });

    const loginRes = await request(app).post('/api/v1/auth/login').send({
      email: 'red@kanto.com',
      password: 'charizardPassword123',
    });
    const { token } = loginRes.body;

    const pokemons = [
      'pikachu',
      'charmander',
      'squirtle',
      'bulbasaur',
      'pidgeotto',
      'butterfree',
    ];

    for (let i = 0; i < pokemons.length; i++) {
      mockPokeApiFetch(pokemons[i], i + 1);
      const res = await request(app)
        .post('/api/v1/me/team/catch')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: pokemons[i] });
      expect(res.status).toBe(201);
    }

    mockPokeApiFetch('snorlax', 143);
    const seventhRes = await request(app)
      .post('/api/v1/me/team/catch')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'snorlax' });

    expect(seventhRes.status).toBe(409);
  });

  it('deve impedir que outro treinador solte um Pokémon que não é seu (403)', async () => {
    await request(app).post('/api/v1/auth/register').send({
      name: 'Trainer A',
      email: 'a@kanto.com',
      city: 'Pallet',
      password: 'password123',
    });
    await request(app).post('/api/v1/auth/register').send({
      name: 'Trainer B',
      email: 'b@kanto.com',
      city: 'Cerulean',
      password: 'password123',
    });

    const loginA = await request(app).post('/api/v1/auth/login').send({
      email: 'a@kanto.com',
      password: 'password123',
    });
    const loginB = await request(app).post('/api/v1/auth/login').send({
      email: 'b@kanto.com',
      password: 'password123',
    });

    mockPokeApiFetch('pikachu', 25);
    const catchRes = await request(app)
      .post('/api/v1/me/team/catch')
      .set('Authorization', `Bearer ${loginA.body.token}`)
      .send({ name: 'pikachu' });

    const forbiddenRelease = await request(app)
      .delete(`/api/v1/me/team/${catchRes.body.data.id}`)
      .set('Authorization', `Bearer ${loginB.body.token}`);

    expect(forbiddenRelease.status).toBe(403);
  });
});
