import request from 'supertest';
import { app } from '@main/app';
import { prisma } from '@infrastructure/database/prisma/client';

describe('Healthcheck (Integration)', () => {
  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('deve retornar 200 OK e status healthy conectado ao banco', async () => {
    const res = await request(app).get('/health');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('healthy');
    expect(res.body.database).toBe('connected');
  });
});
