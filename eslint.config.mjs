import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const config = [
    ...nextCoreWebVitals,
    ...nextTypescript,
    {
        // Keep Node-oriented JS helpers (jest setup/scripts) compatible with current CommonJS usage.
        files: ['**/*.js'],
        rules: {
            '@typescript-eslint/no-require-imports': 'off',
        },
    },
];

export default config;
