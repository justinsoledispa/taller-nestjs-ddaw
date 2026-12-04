import { defineConfig } from 'vitest/config';

// Keep e2e runs isolated from DATABASE_URL values loaded from .env (including Neon).
process.env.NODE_ENV = 'test';
process.env.DB_HOST = 'localhost';
process.env.DB_NAME = 'album_e2e_test';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    fileParallelism: false,
    include: ['**/*.e2e-spec.ts'],
  },
});
