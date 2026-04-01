import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// CI sets VITE_BASE_PATH to /${{ github.event.repository.name }}/ so it always matches the Pages URL.
const base = process.env.VITE_BASE_PATH?.replace(/\/?$/, '/') ?? '/'

export default defineConfig({
  plugins: [react()],
  base,
})
