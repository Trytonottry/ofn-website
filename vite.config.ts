import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/ofn-website/', // Change to your repo name if different, or '/' for custom domain / username.github.io
})
