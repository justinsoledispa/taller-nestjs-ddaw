import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { AppModule } from '../src/app.module.js';
import { configurarApp } from '../src/app.setup.js';
import { Rol, Usuario } from '../src/usuarios/entities/usuario.entity.js';

describe('Fotos API (e2e)', () => {
  let app: INestApplication<App>;
  let token: string;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    configurarApp(app);
    await app.init();

    await app.get(DataSource).getRepository(Usuario).upsert(
      {
        nombre: 'Admin',
        email: 'admin@album.com',
        password: await bcrypt.hash('Admin12345', 10),
        rol: Rol.ADMIN,
      },
      ['email'],
    );

    const respuesta = await request(app.getHttpServer())
      .post('/api/auth/login')
      .send({ email: 'admin@album.com', password: 'Admin12345' })
      .expect(200);

    token = respuesta.body.access_token as string;
  });

  afterAll(async () => {
    await app?.close();
  });

  it('devuelve 404 para una foto inexistente', async () => {
    await request(app.getHttpServer()).get('/api/fotos/999999999').expect(404);
  });

  it('requiere token para crear fotos', async () => {
    await request(app.getHttpServer())
      .post('/api/fotos')
      .send({ titulo: 'Prueba sin token' })
      .expect(401);
  });

  it('rechaza datos de foto inválidos con 400', async () => {
    await request(app.getHttpServer())
      .post('/api/fotos')
      .set('Authorization', `Bearer ${token}`)
      .send({ titulo: '', calificacion: 9, ruta: 'no-es-una-url' })
      .expect(400);
  });
});
