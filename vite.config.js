import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // shadcn / 21st.dev components import from "@/…" (e.g. "@/lib/utils").
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
