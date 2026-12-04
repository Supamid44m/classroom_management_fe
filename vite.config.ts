import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  server: {
    // BE ไม่ได้เปิด CORS จึง proxy /v1 ไปที่ BE ตอน dev
    proxy: { '/v1': 'http://localhost:3000' },
  },
})
