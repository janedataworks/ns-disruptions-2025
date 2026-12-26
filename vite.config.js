import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './', // relative asset paths, so the build also works under a sub-path
  plugins: [react()],
})
