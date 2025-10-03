import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  root: '.',          // ルートをこのリポジトリ直下に設定
  server: {
    port: 5173
  }
})
