import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiBase = (env.VITE_API_BASE_URL || env.VITE_BASE_URL || '').replace(/\/+$/,'');
  return {
  server: {
    host: "::",
    port: 8080,
    proxy: apiBase ? undefined : {
      // If no API base is configured, proxy `/api` to the local backend for dev
      '/api': {
        target: 'http://192.168.0.103:3000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  };
});
