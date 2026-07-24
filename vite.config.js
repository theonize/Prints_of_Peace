import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base + hash routing keeps the built site deployable anywhere:
// a subdirectory, a static host, or straight off the filesystem.
export default defineConfig({
  base: './',
  plugins: [react()],
})
