import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Resolves the `@/` import alias from tsconfig.json.
  resolve: { tsconfigPaths: true },
  test: {
    // Tests sit next to the code they test.
    include: ['app/**/*.test.ts', 'checks/**/*.test.ts'],
  },
});
