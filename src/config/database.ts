import 'dotenv/config';
import type { DataSourceOptions } from 'typeorm';
import { fileURLToPath } from 'node:url';
import { Album } from '../albumes/entities/album.entity.js';
import { Etiqueta } from '../fotos/entities/etiqueta.entity.js';
import { Foto } from '../fotos/entities/foto.entity.js';
import { Usuario } from '../usuarios/entities/usuario.entity.js';

export function opcionesBD(env: NodeJS.ProcessEnv = process.env): DataSourceOptions {
  const produccion = env.NODE_ENV === 'production';
  const databaseUrl = env.NODE_ENV === 'test' ? undefined : env.DATABASE_URL?.trim();
  const entidades =
    env.NODE_ENV === 'test'
      ? [Album, Foto, Etiqueta, Usuario]
      : [fileURLToPath(new URL('../**/*.entity.{js,ts}', import.meta.url))];
  const base: DataSourceOptions = {
    type: 'postgres',
    entities: entidades,
    migrations:
      env.NODE_ENV === 'test'
        ? []
        : [fileURLToPath(new URL('../migrations/*{.js,.ts}', import.meta.url))],
    synchronize: !produccion,
    migrationsRun: produccion,
  };

  if (produccion && !databaseUrl) {
    throw new Error('DATABASE_URL es obligatoria cuando NODE_ENV=production');
  }

  if (databaseUrl) {
    return {
      ...base,
      url: databaseUrl,
      ssl: { rejectUnauthorized: false },
    };
  }

  return {
    ...base,
    host: env.DB_HOST ?? 'localhost',
    port: Number(env.DB_PORT ?? 5432),
    username: env.DB_USER ?? 'postgres',
    password: env.DB_PASSWORD ?? '',
    database: env.DB_NAME ?? 'album',
  };
}
