import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  build: { outDir: 'build' },
  resolve: { tsconfigPaths: true },
  server: { port: 3000 },
})
