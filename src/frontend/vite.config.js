import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
export default defineConfig({
 plugins: [react()],
 server: {
   proxy: { '/api/employees': 'http://localhost:8082', '/api': 'http://localhost:8081' },
 },
})
