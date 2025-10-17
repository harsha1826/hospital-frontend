import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ✅ Adjust base path for Tomcat deployment
export default defineConfig({
  plugins: [react()],
  base: '/hospital-frontend/', // 👈 important for Tomcat subfolder
  build: {
    outDir: 'dist',            // default, but explicitly set for clarity
  },
})
