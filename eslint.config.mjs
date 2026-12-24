import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier';

const config = [
  {
    ignores: [
      '.next/**',
      'out/**',
      'next-env.d.ts',
      'design/**',
      '.claude/**',
      'playwright-report/**',
    ],
  },
  ...nextVitals,
  ...nextTs,
  prettier,
];

export default config;
