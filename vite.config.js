import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: "/mi-pagina-web/",   // 👈 muy importante: usa el nombre exacto de tu repo
  plugins: [react(), tailwindcss()],
})