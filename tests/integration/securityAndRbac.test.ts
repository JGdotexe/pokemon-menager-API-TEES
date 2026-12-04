import request from 'supertest';
import { hash } from 'bcryptjs';
import { app } from '@main/app';
import { prisma } from '@infrastructure/database/prisma/client';
import { resetDatabase } from '../helpers/resetDb';

describe('Segurança OWASP, Validação Zod e RBAC (Integration)', () => {
  beforeEach(async () => {
    await resetDatabase();
  });

  afterAll(async () => {
    await resetDatabase();
    await prisma.$disconnect();
  });

  it('deve retornar 401 ao acessar rota protegida sem token JWT', async () => {
    const res = await request(app)
      .post('/api/v1/me/team/catch')
      .send({ name: 'pikachu' });

    expect(res.status).toBe(401);
  });

  it('deve bloquear TRAINER (403) e liberar GYM_LEADER (200) na alteração de role', async () => {
    const passwordHash = await hash('senhaSegura123', 8);

    const common = await prisma.trainer.create({
      data: {
        name: 'Comum',
        email: 'comum@poke.com',
        city: 'Pallet',
        password: passwordHash,
        role: 'TRAINER',
      },
    });

    await prisma.trainer.create({
      data: {
        name: 'Brock Líder',
        email: 'brock@poke.com',
        city: 'Pewter',
        password: passwordHash,
        role: 'GYM_LEADER',
      },
    });

    const commonLogin = await request(app).post('/api/v1/auth/login').send({
      email: 'comum@poke.com',
      password: 'senhaSegura123',
    });

    const leaderLogin = await request(app).post('/api/v1/auth/login').send({
      email: 'brock@poke.com',
      password: 'senhaSegura123',
    });

    const forbiddenRes = await request(app)
      .patch(`/api/v1/trainers/${common.id}/role`)
      .set('Authorization', `Bearer ${commonLogin.body.token}`)
      .send({ role: 'GYM_LEADER' });

    expect(forbiddenRes.status).toBe(403);

    const allowedRes = await request(app)
      .patch(`/api/v1/trainers/${common.id}/role`)
      .set('Authorization', `Bearer ${leaderLogin.body.token}`)
      .send({ role: 'GYM_LEADER' });

    expect(allowedRes.status).toBe(200);
    expect(allowedRes.body.data.role).toBe('GYM_LEADER');
  });

  it('deve retornar 400 Bad Request para payload inválido (Zod)', async () => {
    const res = await request(app).post('/api/v1/auth/register').send({
      name: 'A',
      email: 'invalido',
      city: 'P',
      password: '123',
    });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('message');
  });

  it('deve sanitizar tags XSS no cadastro de treinador', async () => {
    const res = await request(app).post('/api/v1/auth/register').send({
      name: '<script>alert("xss")</script>Red Trainer',
      email: 'redxss@kanto.com',
      city: 'Pallet Town',
      password: 'charizardPassword123',
    });

    expect(res.status).toBe(201);
    expect(res.body.data.name).toBe('Red Trainer');
  });

  it('deve bloquear com 429 Too Many Requests após exceder o limite no login', async () => {
    for (let i = 0; i < 5; i++) {
      await request(app)
        .post('/api/v1/auth/login')
        .set('x-test-rate-limit', 'true')
        .send({ email: 'ataque@hacker.com', password: 'errada' });
    }

    const blockedRes = await request(app)
      .post('/api/v1/auth/login')
      .set('x-test-rate-limit', 'true')
      .send({ email: 'ataque@hacker.com', password: 'errada' });

    expect(blockedRes.status).toBe(429);
  });
});
