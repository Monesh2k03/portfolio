
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import compression from 'vite-plugin-compression'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		react(),

		// Gzip compression
		compression({
			algorithm: 'gzip',
			ext: '.gz',
			threshold: 1024,
			deleteOriginFile: false,
		}),

		// Brotli compression
		compression({
			algorithm: 'brotliCompress',
			ext: '.br',
			threshold: 1024,
			deleteOriginFile: false,
		}),
	],

	resolve: {
		alias: {
			'@': path.resolve(__dirname, '..'),
		},
	},

	server: {
		host: '0.0.0.0',
		port: 3000,
		strictPort: true,
	},

	build: {
		outDir: '../../dist',
		emptyOutDir: true,
		assetsDir: 'assets',
		sourcemap: false,
		minify: 'esbuild',
		cssMinify: 'esbuild',
		reportCompressedSize: true,

		rollupOptions: {
			output: {
				manualChunks: {
					vendor: ['react', 'react-dom'],
				},
			},
		},
	},
})
