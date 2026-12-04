import { INestApplication, ValidationPipe } from '@nestjs/common';
import { TypeOrmExceptionFilter } from './common/typeorm-exception.filter.js';
import helmet from 'helmet';

export function configurarApp(app: INestApplication): void {
  app.setGlobalPrefix('api');
  app.use(helmet({ contentSecurityPolicy: false }));

  const origenesPermitidos = (process.env.CORS_ORIGIN ?? 'http://localhost:4200')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
  app.enableCors({
    origin: origenesPermitidos.length ? origenesPermitidos : ['http://localhost:4200'],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new TypeOrmExceptionFilter());
}
