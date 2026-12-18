// ESLint 9 (configuration « flat »), règles Next.js 16 + Core Web Vitals.
// `next lint` n'existe plus depuis Next 16 : on appelle eslint directement (npm run lint).
import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';

const config = [
  ...nextCoreWebVitals,
  {
    rules: {
      'react/no-unescaped-entities': 'off',
      '@next/next/no-html-link-for-pages': 'warn',
      // Règles « React Compiler » de react-hooks 7 : motifs qui fonctionnent aujourd'hui, gardés en avertissement.
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/purity': 'warn',
      'react-hooks/refs': 'warn',
      'react-hooks/static-components': 'warn',
      'react-hooks/immutability': 'warn',
      'react-hooks/preserve-manual-memoization': 'warn',
    },
  },
  { ignores: ['.next/**', 'node_modules/**', 'public/**'] },
];

export default config;
