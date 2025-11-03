// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import viteCompression from "vite-plugin-compression";

export default defineConfig({
  plugins: [
    react(),

    // 🔐 Compressione: BROTLI + GZIP (opzionale ma consigliato per compatibilità)
    viteCompression({
      algorithm: "brotliCompress",
      ext: ".br",
      deleteOriginFile: false, // lascia anche il file originale non compresso
    }),
    viteCompression({
      algorithm: "gzip",
      ext: ".gz",
      deleteOriginFile: false,
    }),
  ],

  server: {
    open: true,
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
        secure: false,
      },
    },
  },

  // 🔧 Impostazioni CSS
  css: {
    // Se usi CSS Modules (solo file *.module.css sono locali di default)
    modules: {
      localsConvention: "camelCase",
      scopeBehaviour: "local",
    },
    // Sorgenti CSS in dev utili se vuoi debuggare i file esatti
    devSourcemap: true,
  },

  build: {
    // ✅ Un UNICO bundle CSS (come main.css del sito di esempio)
    cssCodeSplit: false,

    // JS: lascia che Vite spezzetti vendor e app per migliore caching
    rollupOptions: {
      output: {
        // Spezzetta i vendor JS in un chunk separato (non tocca il CSS unico)
        manualChunks: {
          vendor: ["react", "react-dom", "react-router-dom"],
        },
      },
    },

    sourcemap: false, // più leggero in prod
    assetsDir: "assets",
    chunkSizeWarningLimit: 1200,
  },
});
