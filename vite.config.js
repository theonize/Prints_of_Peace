import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base + hash routing keep the built site deployable on any static host,
// from any subdirectory, with no server rewrite rules. It does have to be served
// over HTTP: the entry is an external ES module, which browsers refuse to load
// from a file:// origin.
export default defineConfig({
  base: './',
  plugins: [react()],
})
