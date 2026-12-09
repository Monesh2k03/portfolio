
import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
	// Global ignores
	globalIgnores(['dist', 'node_modules', 'coverage']),

	{
		files: ['**/*.{js,jsx}'],

		extends: [
			js.configs.recommended,
			reactHooks.configs.flat.recommended,
			reactRefresh.configs.vite
		],

		rules: {
			// ==========================================
			// Variables and declarations
			// ==========================================
			'no-var': 'error',
			'prefer-const': 'error',
			'react-refresh/only-export-components': 'off',
			'no-unused-vars': [
				'error',
				{
					vars: 'all',
					args: 'all',
					argsIgnorePattern: '^_',
					caughtErrors: 'all',
					ignoreRestSiblings: true
				}
			],
			'no-undef': 'error',

			// ==========================================
			// Conditions and control flow
			// ==========================================
			'curly': ['error', 'all'],
			'eqeqeq': ['error', 'always'],
			'no-else-return': 'error',
			'no-lonely-if': 'error',
			'no-nested-ternary': 'error',
			'no-constant-condition': 'error',
			'no-unreachable': 'error',
			'no-fallthrough': 'error',
			'no-implicit-coercion': 'error',

			// ==========================================
			// Console and debugging
			// ==========================================
			'no-console': 'error',
			'no-debugger': 'error',
			'no-alert': 'error',

			// ==========================================
			// Imports and code quality
			// ==========================================
			'no-duplicate-imports': 'error',
			'no-unexpected-multiline': 'error',
			'no-useless-return': 'error',
			'no-duplicate-case': 'error',
			'no-dupe-keys': 'error',
			'no-sparse-arrays': 'error',
			'no-unneeded-ternary': 'error',
			'no-return-assign': 'error',
			'no-return-await': 'error',

			// ==========================================
			// Maintainability
			// ==========================================
			'complexity': ['warn', 10],
			'max-depth': ['warn', 3],
			'max-nested-callbacks': ['warn', 3],
			'max-lines-per-function': [
				'warn',
				{
					max: 1500,
					skipBlankLines: true,
					skipComments: true
				}
			],

			// ==========================================
			// Formatting
			// ==========================================
			'semi': ['error', 'always'],
			'comma-dangle': ['error', 'never'],

			// ==========================================
			// React Hooks
			// ==========================================
			'react-hooks/rules-of-hooks': 'error',
			'react-hooks/exhaustive-deps': 'error'
		},

		languageOptions: {
			parserOptions: {
				ecmaFeatures: {
					jsx: true
				}
			}
		}
	},

	// Browser environment
	{
		files: ['src/**/*.{js,jsx}'],
		ignores: ['src/config/**'],
		languageOptions: {
			globals: globals.browser
		}
	},

	// Node.js environment for configuration files
	{
		files: ['src/config/**/*.{js,jsx}'],
		languageOptions: {
			globals: globals.node
		}
	}
]);

