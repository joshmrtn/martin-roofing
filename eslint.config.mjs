import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    // Wrangler's local temp files.
    '.wrangler/**',
  ]),
  {
    rules: {
      // Allow apostrophes in JSX text, so contractions in copy need no escaping.
      'react/no-unescaped-entities': ['error', { forbid: ['>', '}', '"'] }],
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'next/image',
              message:
                'Use OptimizedImage from @/app/ui/optimized-image, which works with the static export.',
            },
            {
              name: 'next-image-export-optimizer',
              message:
                'Use OptimizedImage from @/app/ui/optimized-image, which adds development defaults.',
            },
          ],
        },
      ],
    },
  },
  {
    // The wrapper itself is the one place allowed to import the optimizer.
    files: ['app/ui/optimized-image.tsx'],
    rules: {
      'no-restricted-imports': 'off',
    },
  },
]);

export default eslintConfig;
