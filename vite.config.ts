import path from 'node:path';
import preact from '@preact/preset-vite';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig({
	preview: { port: 8000 },
	server: { port: 8000 },
	build: { rollupOptions: { input: { main: 'index.html', notfound: '404.html' } } },
	resolve: { alias: { '@': path.join(__dirname, 'src') } },
	plugins: [preact()],
});
