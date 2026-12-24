import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { resolve } from 'node:path'

export default defineConfig(({ mode }) => {
  const backendDirectory = resolve(process.cwd(), '../backend')
  const { API_PROXY_TARGET } = loadEnv(mode, backendDirectory, 'API_')

  if (mode === 'development' && !API_PROXY_TARGET) {
    throw new Error('API_PROXY_TARGET must be set for local development.')
  }

  return {
    plugins: [react()],
    server: mode === 'development'
      ? {
          proxy: {
            '/api': { target: API_PROXY_TARGET, changeOrigin: true },
            '/storage': { target: API_PROXY_TARGET, changeOrigin: true },
          },
        }
      : undefined,
  }
})
