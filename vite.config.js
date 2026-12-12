import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// The live site is the product page (index.html, src/product/). The earlier full
// website is kept in archief/website.html and src/App.jsx but is not built.
export default defineConfig({
  plugins: [react()],
})
