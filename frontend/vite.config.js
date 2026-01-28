import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import mkcert from "vite-plugin-mkcert";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [
      react(),
      mkcert(),
      VitePWA({
        registerType: "autoUpdate",
        devOptions: {
          enabled: true, // 👈 enable PWA in dev mode
        },
        manifest: {
          name: "My React PWA",
          short_name: "ReactPWA",
          description: "My Vite React Progressive Web App",
          theme_color: "#ffffff",
          background_color: "#ffffff",
          display: "standalone",
          start_url: "/",
          icons: [
            {
              src: "/logo1.png",
              sizes: "192x192",
              type: "image/png",
            },
            {
              src: "/logo2.png",
              sizes: "512x512",
              type: "image/png",
            },
          ],
        },
      }),
    ],
    server: {
      port: parseInt(env.VITE_PORT) || 5173,
      https: true,
      strictPort: true,
    },
  };
});
