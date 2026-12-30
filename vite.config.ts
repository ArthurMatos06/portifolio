import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { defineConfig, loadEnv, type Plugin } from 'vite'

// Open Graph exige URLs absolutas. As tags og:url / og:image só são emitidas quando
// VITE_SITE_URL está definida (ex.: VITE_SITE_URL=https://meu-dominio.com) — e o
// og:image também exige public/og.png. Sem isso são omitidas, em vez de publicar
// um domínio inválido.
function openGraphUrls(siteUrl: string | undefined): Plugin {
  return {
    name: 'open-graph-urls',
    transformIndexHtml() {
      if (!siteUrl) return []
      const base = siteUrl.replace(/\/+$/, '')
      const tags = [
        { tag: 'meta', attrs: { property: 'og:url', content: base }, injectTo: 'head' as const },
      ]
      if (existsSync(path.resolve(import.meta.dirname, 'public/og.png'))) {
        tags.push({
          tag: 'meta',
          attrs: { property: 'og:image', content: `${base}/og.png` },
          injectTo: 'head' as const,
        })
      }
      return tags
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    openGraphUrls(loadEnv(mode, import.meta.dirname, 'VITE_').VITE_SITE_URL),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        // Separa os vendors em chunks estáveis: mudar o código do app não invalida
        // o cache das bibliotecas. Todos carregam no início (são dependências
        // estáticas do app); o que é carregado sob demanda usa import() no código.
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
}))
