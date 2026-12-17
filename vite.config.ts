import react from '@vitejs/plugin-react'
// import { defineConfig } from 'vite' //changing this so that typescript recognizes
//  vitest's test property
import { defineConfig } from 'vitest/config'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test:{
    environment:'jsdom',
    globals:true,
    setupFiles: './src/test/setup.ts',
  },
})
