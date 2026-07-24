import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base + hash routing keep the built site deployable on any static host and
// under any subpath — GitHub Pages project sites included — with no rewrite rules.
export default defineConfig({
  base: './',
  plugins: [react()],
})
