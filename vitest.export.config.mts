import { defineConfig } from 'vitest/config';

// Checks of the built site in `out/`, kept apart from the unit tests because
// they need `pnpm build` to run first.
export default defineConfig({
  // Resolves the `@/` import alias from tsconfig.json.
  resolve: { tsconfigPaths: true },
  test: {
    include: ['checks/**/*.check.ts'],
  },
});
