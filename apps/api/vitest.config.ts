import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    deps: {
      inline: ['drizzle-orm', 'drizzle-orm/node-postgres']
    }
  }
});
