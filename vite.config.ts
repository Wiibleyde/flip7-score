import { defineConfig } from 'vite'
import { nitro } from 'nitro/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart(),
    viteReact(),
    nitro({
      preset: 'bun',
      // Traced alone, tslib loses the es6 entry Bun resolves to and the server dies on boot.
      noExternals: ['tslib'],
    }),
  ],
})
