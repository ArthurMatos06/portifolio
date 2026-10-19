import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        // Code-splitting: separa os vendors em chunks menores.
        // Download em paralelo + cache de longo prazo por biblioteca.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)\// },
            { name: 'motion', test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)\// },
            { name: 'radix', test: /node_modules[\\/](@radix-ui|radix-ui)\// },
            { name: 'lenis', test: /node_modules[\\/]lenis\// },
            { name: 'emailjs', test: /node_modules[\\/]@emailjs\// },
            {
              name: 'icons',
              test: /node_modules[\\/](react-icons|lucide-react)\//,
            },
            {
              name: 'utils',
              test: /node_modules[\\/](clsx|tailwind-merge|class-variance-authority)\//,
            },
          ],
        },
      },
    },
  },
})
